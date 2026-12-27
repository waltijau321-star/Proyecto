// topics/salicilatos/content.js - Intoxicación por salicilatos (Farmacología Clínica y Toxicología, módulo 142).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Palmer y Clegg 2020, NEJM: la revisión central y el PDF del repo. Metabolismo y cinética saturable,
//       aguda contra crónica, mecanismos del trastorno ácido-base, tabla 1 de diagnósticos iniciales erróneos,
//       tabla 2 de tratamiento (carbón, irrigación, líquidos, alcalinización, diálisis, ventilación) y el
//       atrapamiento iónico urinario.
//   [2] Sidlak y cols. 2025, Cureus: revisión narrativa para urgencias, abierta. Umbral de 150 mg/kg, acúfeno,
//       predictores, interferencia del cloro, hipoglucorraquia, esquema de alcalinización de 2025, secuencia
//       de intubación y tabla de indicaciones de diálisis.
//   [3] EXTRIP salicilatos 2015 (Juurlink, Ann Emerg Med): las recomendaciones con su grado y las dos cifras
//       que no coinciden con el algoritmo del NEJM.
//   [4] Isoardi y cols. 2022, J Med Toxicol: 132 presentaciones; efecto medido del carbón sobre la concentración
//       pico y del bicarbonato sobre la semivida.
//   [5] Shively, Hoffman y Manini 2017: predictores independientes de desenlace grave y el punto de corte del lactato.
//   [6] Halani y Wu 2020, BMJ Case Rep: anciano con salicilismo crónico por subsalicilato de bismuto y una
//       concentración dentro del rango de referencia.
//   [7] Wong y cols. 2016, J Med Toxicol: salicilismo crónico por gel tópico, con los números de la hemodiálisis.
//   [8] Peketi y cols. 2024, Cureus: rebote de la concentración tras una sesión de baja eficiencia.
//   [9] King, Kern y Jaar 2019, CJASN: por qué el salicilato es un tóxico ideal para la hemodiálisis.
//   [10] Kaewput y cols. 2021, PLoS One: rabdomiólisis en 13 805 ingresos. [11] Petnak y cols. 2021, Diseases:
//       choque circulatorio en la misma cohorte. [12] Shastry y cols. 2021, J Med Toxicol: vigilancia
//       cardiovascular de quien recibe bicarbonato antidotal.
// Lo que el tema resuelve así:
//   - El eje es que la cifra engaña por tres caminos distintos: el nivel bajo temprano, el nivel "normal" del
//     crónico y el nivel que baja mientras el paciente empeora. Tres fichas separadas, una por camino.
//   - Los umbrales de diálisis del NEJM [1] y de EXTRIP [2,3] no coinciden. Se muestran los dos, con su fuente.
//   - La intubación lleva ficha propia porque es el error que mata, y porque el residente la hará antes que nada.
//   - La alcalinización se escribe con sus dos esquemas publicados, el del NEJM y el de la revisión de 2025.
//   - El paracetamol tiene su ficha en `hepatotoxicidad-farmacos`; aquí solo aparece como coingesta obligada de pedir.

export const meta = {
  id: 'salicilatos',
  titulo: 'Intoxicación por salicilatos',
  accent: '#8a5a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">El salicilato <strong>desacopla la fosforilación oxidativa</strong>: la mitocondria sigue quemando sustrato pero ya no fabrica ATP, y toda esa energía sale como calor. De ahí vienen la fiebre, la taquipnea, los cetoácidos y la hipoglucemia. Además estimula directamente el centro respiratorio del bulbo, y por eso el mismo paciente tiene <strong>alcalosis respiratoria y acidosis metabólica a la vez</strong>.</p>
<p style="margin:0 0 14px;">No hay antídoto. El tratamiento son cuatro cosas: <strong>carbón</strong> para lo que queda en el tubo digestivo, <strong>líquidos</strong> para el déficit de 4 a 6 litros, <strong>bicarbonato</strong> para sacar el salicilato de los tejidos y atraparlo en la orina, y <strong>hemodiálisis</strong> cuando hay encefalopatía, hipoxia, concentración alta o acidemia.</p>
<p style="margin:0;">Y una regla que ordena el tema: <strong>la cifra engaña</strong>. Engaña temprano, cuando todavía no se absorbe; engaña en el crónico, que se envenena dentro del rango terapéutico; y engaña cuando baja mientras el paciente empeora, porque el salicilato se fue a los tejidos. Lo que manda es el pH y el estado mental.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Palmer BF, Clegg DJ. Salicylate Toxicity. N Engl J Med. 2020;382(26):2544-2555. doi:10.1056/NEJMra2010852',
  'Sidlak AM, Spadaro A, Koyfman A, Long B. Acute Salicylate Toxicity: A Narrative Review for Emergency Clinicians. Cureus. 2025;17(9):e91505. doi:10.7759/cureus.91505',
  'Juurlink DN, Gosselin S, Kielstein JT, et al. Extracorporeal Treatment for Salicylate Poisoning: Systematic Review and Recommendations From the EXTRIP Workgroup. Ann Emerg Med. 2015;66(2):165-181. doi:10.1016/j.annemergmed.2015.03.031',
  'Isoardi KZ, Henry C, Harris K, Isbister GK. Activated Charcoal and Bicarbonate for Aspirin Toxicity: a Retrospective Series. J Med Toxicol. 2022;18(1):30-37. doi:10.1007/s13181-021-00865-0',
  'Shively RM, Hoffman RS, Manini AF. Acute salicylate poisoning: risk factors for severe outcome. Clin Toxicol (Phila). 2017;55(3):175-180. doi:10.1080/15563650.2016.1271127',
  'Halani S, Wu PE. Salicylate toxicity from chronic bismuth subsalicylate use. BMJ Case Rep. 2020;13(11):e236929. doi:10.1136/bcr-2020-236929',
  'Wong A, Mac K, Aneman A, Wong J, Chan BS. Modern Intermittent Haemodialysis (IHD) is an Effective Method of Removing Salicylate in Chronic Topical Salicylate Toxicity. J Med Toxicol. 2016;12(1):130-133. doi:10.1007/s13181-015-0502-z',
  'Peketi SH, Upadrista PK, Cadet B, Cadet J, Cadet N. Salicylate Poisoning and Rebound Toxicity. Cureus. 2024;16(5):e60241. doi:10.7759/cureus.60241',
  'King JD, Kern MH, Jaar BG. Extracorporeal Removal of Poisons and Toxins. Clin J Am Soc Nephrol. 2019;14(9):1408-1415. doi:10.2215/CJN.02560319',
  'Kaewput W, Thongprayoon C, Petnak T, et al. Rhabdomyolysis among hospitalized patients for salicylate intoxication in the United States: Nationwide inpatient sample 2003-2014. PLoS One. 2021;16(3):e0248242. doi:10.1371/journal.pone.0248242',
  'Petnak T, Thongprayoon C, Kaewput W, et al. Circulatory Shock among Hospitalized Patients for Salicylate Intoxication. Diseases. 2021;9(1):7. doi:10.3390/diseases9010007',
  'Shastry S, Ellis J, Loo G, Vedanthan R, Richardson LD, Manini AF. Antidotal Sodium Bicarbonate Therapy: Delayed QTc Prolongation and Cardiovascular Events. J Med Toxicol. 2021;17(1):27-36. doi:10.1007/s13181-020-00799-z'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Intoxicación aguda',
      tituloB: 'Intoxicación crónica',
      compensada: '<strong>Náusea, vómito, dolor abdominal y acúfeno</strong> en las primeras horas, con taquipnea e hiperpnea. La mayoría desarrolla la toxicidad entre las <strong>4 y las 12 horas</strong> de la ingesta. Conforme sube la concentración: fiebre, sudoración, apatía e incoordinación; y en lo grave, alucinaciones, convulsiones, edema cerebral, coma y edema pulmonar no cardiogénico. El antecedente suele estar: el paciente lo dice o llega con el frasco.',
      descompensada: '<strong>Confusión, caídas y deterioro funcional en un anciano</strong>, sin ningún antecedente de sobredosis. Los síntomas clásicos son más leves o faltan: la hipoacusia de la edad enmascara el acúfeno, la taquipnea se atribuye al pulmón o al corazón, la fiebre con confusión parece sepsis, y la acidosis con cetonas parece cetoacidosis. En una serie, el <strong>60 % pasó por un estudio neurológico completo</strong>, lo que retrasó el diagnóstico hasta tres días.'
    },
    laboratorio: [
      { prueba: 'Concentración sérica de salicilato, seriada', utilidad: 'El rango terapéutico antiinflamatorio es de <strong>15 a 30 mg/dL</strong>. Una sola toma no basta y <strong>una concentración indetectable en las primeras horas no descarta nada</strong>: hay casos tratados cuyo primer valor, hasta cuatro horas después de la ingesta, fue indetectable. Se repite cada 2 horas.' },
      { prueba: 'Gasometría venosa o arterial', utilidad: 'Es la prueba que decide, más que la concentración. Más de la mitad de los intoxicados tiene <strong>alcalosis respiratoria con acidosis metabólica de brecha elevada</strong>. Un pH ácido en el adulto que ingirió solo salicilato es raro y orienta a coingesta de depresores.' },
      { prueba: 'Electrolitos con cloro y brecha aniónica', utilidad: 'Doble trampa: el salicilato alto hace que algunos analizadores <strong>sobreestimen el cloro</strong>, lo que baja o anula la brecha aniónica calculada. Con un analizador se midió un 15 % de cloro falso por encima de 60 mg/dL de salicilato. El vómito añade alcalosis metabólica y aplana más la brecha.' },
      { prueba: 'Potasio, repetido', utilidad: 'La hipopotasemia es la alteración más frecuente, en 25,4 % de los ingresos, y empeora con la alcalinización. <strong>Sin potasio normal no se consigue orina alcalina</strong>, porque el riñón intercambia potasio por hidrogeniones.' },
      { prueba: 'Glucosa sérica y capilar', utilidad: 'Hiperglucemia temprana de 200 a 300 mg/dL, hipoglucemia después. La glucosa del sistema nervioso central puede estar baja con glucemia normal (<strong>hipoglucorraquia</strong>) y explicar sola la encefalopatía.' },
      { prueba: 'Lactato', utilidad: 'Puede ser normal al principio, porque la acidosis no viene del metabolismo anaerobio sino del desacoplamiento. Pero un lactato de ingreso mayor de <strong>2,25 mmol/L</strong> tuvo 78 % de sensibilidad y 67 % de especificidad para un desenlace grave.' },
      { prueba: 'Paracetamol sérico', utilidad: 'Obligado en todo intento suicida, porque el analgésico se reporta mal y las dos moléculas se venden juntas en los mismos productos de mostrador.' },
      { prueba: 'Función renal, biometría y electrocardiograma', utilidad: 'La falla renal es la disfunción orgánica más frecuente y además cambia el umbral de diálisis. El electrocardiograma vigila el QT, que se alarga con el bicarbonato y la hipopotasemia.' }
    ],
    no_invasivos: [
      { metodo: 'Frecuencia respiratoria contada a pie de cama', interpretacion: 'El dato más barato y el que más se falsea: la cifra anotada suele ser inexacta, y el paciente puede tener una frecuencia normal con volumen corriente aumentado. La frecuencia respiratoria fue <strong>predictor independiente de desenlace grave</strong>, con razón de momios de 1,29 por cada respiración.', cutoff: 'Hiperpnea' },
      { metodo: 'pH urinario con tira reactiva', interpretacion: 'La meta de la alcalinización es un <strong>pH urinario mayor de 7,5</strong>. Subirlo de 6,1 a 8,1 multiplica por 18 la depuración del salicilato. Se revisa cada hora al principio.', cutoff: 'Mayor de 7,5' },
      { metodo: 'Estado mental, valorado y revalorado', interpretacion: 'Confusión, agitación o coma indican neurotoxicidad y son <strong>indicación de diálisis por sí mismos</strong>, sin importar la concentración, salvo que se expliquen por una coingesta o por hipoglucorraquia que cede con dextrosa.', cutoff: 'Cualquier cambio' }
    ],
    imagen: [
      { modalidad: 'Radiografía de tórax', hallazgos: 'Busca <strong>edema pulmonar no cardiogénico</strong>, que es una de las indicaciones de diálisis cuando requiere oxígeno, y descarta otras causas de la taquipnea.' },
      { modalidad: 'Tomografía de cráneo', hallazgos: 'No diagnostica nada del salicilato. Aparece aquí porque es lo que se pide al anciano confuso, y porque ese camino es el que retrasa el diagnóstico.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'El ácido que desacopla', color: '#8a5a2e', figura: 'desacoplamiento',
      definicion: 'La intoxicación por salicilatos es un trastorno metabólico, no un síndrome por receptor. El salicilato <strong>desacopla la fosforilación oxidativa</strong> e inhibe las deshidrogenasas del ciclo de Krebs, y de ahí sale todo lo demás.',
      fisiopatologia: 'Sin acoplamiento, el protón vuelve a la matriz sin pasar por la ATP sintasa: se quema sustrato y <strong>se produce calor en vez de ATP</strong>. La célula compensa acelerando la glucólisis a través de la fosfofructocinasa, consume glucógeno y lipoliza, lo que genera lactato y cetoácidos. En paralelo, el salicilato estimula el centro respiratorio del bulbo y los quimiorreceptores periféricos, lo que produce alcalosis respiratoria.',
      epidemiologia: 'En Estados Unidos se reportan unas <strong>25 000 exposiciones al ácido acetilsalicílico al año</strong>. En 2018, de 17 380 casos, 1761 tuvieron efectos moderados o graves y 26 pacientes murieron. En una revisión de unos 14 000 ingresos, más del <strong>20 % tuvo falla de al menos un órgano</strong> y la mortalidad intrahospitalaria fue de 1 %.',
      factores_riesgo: ['Intento suicida en el adulto joven', 'Uso terapéutico crónico en el anciano', 'Enfermedad renal previa o hipoalbuminemia', 'Coingesta de depresores del sistema nervioso', 'Varios productos con salicilato a la vez'],
      clinica: 'Fiebre, taquipnea, acúfeno, náusea y vómito, y en lo grave alteración del estado mental. La hipertermia por encima de 40 grados es rara y, cuando aparece, suele ser preterminal.',
      criterios_dx: 'Concentración sérica de salicilato elevada en el contexto clínico correcto. En ausencia de antecedente, la combinación de <strong>alcalosis respiratoria inexplicada, acidosis metabólica con brecha elevada y alteración del estado mental</strong> basta para pedirla.',
      laboratorio: 'Gasometría, electrolitos con cloro, potasio, glucosa, lactato, función renal, salicilato y paracetamol seriados, y electrocardiograma.',
      dx_diferencial: 'Sepsis, cetoacidosis diabética o alcohólica, cetosis de ayuno, uremia, alcoholes tóxicos y los otros desacopladores: dinitrofenol, herbicidas clorofenoxi y arseniato.',
      tx_medico: 'Soporte, descontaminación digestiva, reposición de volumen y alcalinización del suero y de la orina. <strong>No hay antídoto.</strong> Se recomienda consultar al centro toxicológico en todo caso sospechado o confirmado.',
      tx_farmacologico: 'Carbón activado, bicarbonato de sodio con potasio, dextrosa, y benzodiacepinas si hay convulsiones. La hemodiálisis es el tratamiento definitivo del caso grave.',
      criterios_uci: 'Toxicidad grave, necesidad de vasopresores o de apoyo ventilatorio, o vigilancia de laboratorio cada 2 a 4 horas. El caso leve puede manejarse en piso.',
      criterios_tips: 'La frase que ordena el tema: el salicilato no envenena un receptor, apaga la fábrica de energía. Fiebre sin infección, taquipnea sin neumonía y acidosis sin lactato alto son la misma cosa vista desde tres ángulos.',
      criterios_trasplante: 'Toda ingesta voluntaria sale con valoración de salud mental. El paciente con toxicidad crónica sale con la lista de sus productos revisada.',
      algoritmo: ['Sospecha por clínica o por antecedente', 'Gasometría y salicilato seriados', 'Carbón si procede', 'Líquidos y bicarbonato', '¿Criterio de hemodiálisis?', 'Vigilancia hasta que la concentración baje']
    },
    {
      nombre: 'Aguda y crónica: dos enfermedades', color: '#8c2e3a',
      definicion: 'El mismo tóxico produce dos cuadros que se diagnostican distinto, se parecen poco y tienen pronósticos distintos. La exposición aguda se define como una dosis de <strong>150 mg/kg en menos de ocho horas</strong>.',
      fisiopatologia: 'En la crónica, la carga tisular basal ya es alta y las vías de eliminación están saturadas, así que una dosis más se acumula: la semivida normal de 2 a 4 horas puede estirarse hasta <strong>20 horas</strong>. Como el fármaco ya está distribuido en los tejidos, incluido el sistema nervioso, los síntomas aparecen con concentraciones séricas más bajas, a veces dentro del rango terapéutico alto.',
      epidemiologia: 'La aguda ocurre sobre todo en adultos jóvenes con antecedente psiquiátrico o sobredosis previa. La crónica es del anciano, que suele tener más de un médico y por lo tanto riesgo de prescripción duplicada. La mortalidad y la morbilidad son <strong>mayores en la crónica</strong>, y la razón es el retraso diagnóstico.',
      factores_riesgo: ['Edad avanzada con varios prescriptores', 'Remedios de mostrador para la gripe o el estómago', 'Crema de salicilato de metilo más cojín eléctrico', 'Piel irritada o con la barrera rota', 'Enfermedad renal previa o hipoalbuminemia'],
      clinica: 'En la aguda hay correlación aproximada entre la concentración que sube y las manifestaciones esperadas. En la crónica <strong>esa correlación no existe</strong>, y confiar en el número subestima la gravedad.',
      criterios_dx: 'En la crónica el diagnóstico es de sospecha: anciano con taquipnea, trastorno ácido-base, sobre todo alcalosis respiratoria inexplicada, y alteración neurológica no focal, o deterioro de la capacidad de autocuidado sin causa. <strong>Aunque no haya antecedente de ingesta, se mide el salicilato.</strong>',
      laboratorio: 'Igual en las dos, pero en la crónica se interpreta con el umbral bajado: una concentración "normal alta" con acidosis y confusión es intoxicación.',
      dx_diferencial: 'Encefalopatía de origen indeterminado, demencia o delirio, encefalitis viral, asterixis sin explicación, infarto inminente, neumonía, intoxicación o abstinencia alcohólica, cetoacidosis alcohólica o diabética y sepsis. Esa lista es la de los diagnósticos iniciales que recibieron pacientes con salicilismo crónico.',
      tx_medico: 'El mismo esquema, pero con el umbral de diálisis más bajo, porque la carga tisular es mayor de lo que dice el suero.',
      tx_farmacologico: 'Líquidos y alcalinización. En el salicilismo crónico leve, retirar la fuente y dar líquidos isotónicos puede bastar.',
      criterios_uci: 'En el crónico, cualquier alteración del estado mental ya es criterio de vigilancia estrecha y de valorar diálisis.',
      criterios_tips: 'Si el paciente es mayor de 65 años y el diagnóstico de trabajo es "encefalopatía metabólica a estudio", el salicilato es una de las dos o tres cosas que se piden antes de la punción lumbar.',
      criterios_trasplante: 'Revisar con el paciente y su familia todos los frascos de la casa, incluidos los tópicos y los remedios para el estómago.',
      algoritmo: ['Anciano confuso con taquipnea', 'Gasometría: ¿alcalosis respiratoria?', 'Pedir salicilato aunque no haya antecedente', 'Retirar la fuente', 'Líquidos y alcalinización', 'Valorar diálisis con umbral bajo']
    },
    {
      nombre: 'De dónde sale el salicilato', color: '#2e5c7a', figura: 'fuentes-salicilato',
      definicion: 'La intoxicación rara vez viene de una sola caja de aspirina. Viene de la suma de productos que el paciente no identifica como salicilato.',
      fisiopatologia: 'Todas las formas se convierten en salicilato en el cuerpo, pero la cantidad por dosis cambia muchísimo entre productos. La absorción dérmica aumenta con el calor, que abre los poros y dispersa la crema, y con la piel irritada o con la barrera rota.',
      epidemiologia: 'El <strong>salicilato de metilo</strong>, el aceite de gaulteria, es la forma más concentrada: 1 mL de una solución al 98 % contiene <strong>1400 mg de salicilato</strong>. El <strong>subsalicilato de bismuto</strong> aporta 8,7 mg por mililitro. Una cucharada de aceite de gaulteria basta para intoxicar a un niño, y su sabor dulce lo vuelve especialmente peligroso.',
      factores_riesgo: ['Aspirina de 81, 325 o 500 mg', 'Polvos y comprimidos para la migraña o la gripe con aspirina', 'Subsalicilato de bismuto para el estómago', 'Aceite de gaulteria como saborizante', 'Linimentos y parches tópicos', 'Removedores de verrugas con ácido salicílico'],
      clinica: 'La toxicidad tópica rara vez es grave, pero existe: hay casos por aplicación extensa sobre piel con psoriasis y por uso de envoltura plástica sobre piel íntegra. El caso publicado de un hombre de 54 años que usó un gel con 26 % de salicilato de metilo durante una semana llegó con disnea, brecha aniónica de 30 y <strong>78,7 mg/dL</strong>.',
      criterios_dx: 'Se pide salicilato en toda exposición tópica o por ingesta de aceite de gaulteria en el niño, y en toda sobredosis de analgésico no identificado.',
      laboratorio: 'Concentración sérica. En la exposición dérmica la absorción continúa después del ingreso, así que la concentración puede <strong>seguir subiendo pese a la eliminación forzada</strong> si no se descontamina la piel.',
      dx_diferencial: 'Otros productos de mostrador en la misma caja: paracetamol, cafeína, butalbital, antihistamínicos.',
      tx_medico: '<strong>Descontaminación externa</strong> en toda exposición tópica, antes de cualquier otra cosa. Quitar el producto, retirar la fuente de calor y lavar.',
      tx_farmacologico: 'El resto del esquema no cambia. En el caso tópico crónico publicado, la hemodiálisis de 5 horas logró una razón de extracción de 0,44 y una depuración de 78,5 mL/min, sin rebote.',
      criterios_uci: 'Igual que en la aguda: estado mental, oxigenación y acidosis.',
      criterios_tips: 'La pregunta que hay que hacer con todas las letras es "qué se puso en la piel", no solo "qué tomó". Nadie considera medicamento a una pomada.',
      criterios_trasplante: 'Al alta, lista escrita de los productos que contienen salicilato y la indicación de no combinarlos.',
      algoritmo: ['Preguntar por tomados y aplicados', 'Descontaminar la piel', 'Medir salicilato', 'Repetir la medición', 'Tratar según concentración y clínica']
    },
    {
      nombre: 'La cinética que cambia de orden', color: '#5a4a7a',
      definicion: 'A dosis terapéutica el salicilato se elimina en proporción a lo que hay. Saturadas las enzimas hepáticas, pasa a eliminarse <strong>una cantidad fija por unidad de tiempo</strong>, y la semivida se alarga sin techo.',
      fisiopatologia: 'El ácido acetilsalicílico es un profármaco con semivida de unos 20 minutos: se hidroliza a ácido salicílico en la pared intestinal, los eritrocitos y el hígado. El salicílico se conjuga con glicina para formar ácido salicilúrico (49 %) y con glucurónico (12 y 22 %), vías <strong>fácilmente saturables</strong>. Solo un 10 % del salicilato sin cambios se excreta libre por el riñón, y esa fracción es la que depende del pH urinario.',
      epidemiologia: 'A 10 mg/dL, el 90 % circula unido a albúmina; al subir la concentración total, aumenta la fracción libre. El volumen de distribución es bajo, de <strong>0,2 L/kg</strong>, y el peso molecular de 138 dalton: por eso se dializa tan bien.',
      factores_riesgo: ['Dosis repetidas en poco tiempo', 'Hipoalbuminemia', 'Uso crónico previo', 'Enfermedad renal', 'Fármacos que desplazan el salicilato de la albúmina'],
      clinica: 'Lo que se ve en la cama es que la concentración sigue subiendo horas después de la última dosis, y que el paciente empeora cuando ya se creía estabilizado.',
      criterios_dx: 'No hay nomograma. A diferencia del paracetamol, <strong>ninguna curva predice la toxicidad del salicilato</strong> a partir de la dosis y la hora.',
      laboratorio: 'Concentraciones seriadas cada 2 horas mientras suban. Un caso reportado no desarrolló toxicidad hasta <strong>35 horas</strong> después de una ingesta única.',
      dx_diferencial: 'Pensar en absorción retrasada por piloroespasmo, por comprimido con capa entérica o de liberación prolongada, y por bezoar.',
      tx_medico: 'Vigilar más tiempo del que parece necesario, y no dar de alta con una sola medición en descenso si la ingesta fue de un preparado con capa entérica.',
      tx_farmacologico: 'El carbón sigue siendo útil pasadas las dos horas clásicas precisamente por esta cinética.',
      criterios_uci: 'Concentración en ascenso pese al tratamiento, o acidosis que no corrige.',
      criterios_tips: 'La frase operativa: en salicilatos el reloj no corre desde la ingesta, corre desde la última concentración que subió.',
      criterios_trasplante: 'No se decide el alta por el tiempo transcurrido sino por la tendencia de la concentración y la normalización del estado ácido-base.',
      algoritmo: ['Primera concentración', 'Repetir a las 2 horas', '¿Sigue subiendo?', 'Carbón y alcalinización', 'Repetir hasta descenso sostenido']
    },
    {
      nombre: 'El trastorno mixto', color: '#3f6b52',
      definicion: 'La firma de laboratorio del salicilato: <strong>alcalosis respiratoria y acidosis metabólica de brecha elevada en el mismo paciente</strong>, presente en más de la mitad de los casos.',
      fisiopatologia: 'La alcalosis viene de la estimulación directa del centro respiratorio. La acidosis viene de los cetoácidos y otros ácidos orgánicos producidos por el desacoplamiento; <strong>la contribución del salicilato mismo a la brecha es menor de 5 mmol/L</strong>. Además, el riñón excreta bicarbonato para compensar la alcalosis respiratoria, lo que gasta el amortiguador justo cuando van a llegar los ácidos.',
      epidemiologia: 'La alcalosis respiratoria pura ocurre en 20 a 22 % de los pacientes. Alrededor del <strong>20 % tiene acidosis hiperclorémica con brecha normal</strong>. Un pH ácido es más frecuente en lactantes y niños pequeños, cuya respuesta respiratoria a la acidosis es insuficiente.',
      factores_riesgo: ['Coingesta de depresores respiratorios', 'Edad pediátrica', 'Vómito abundante, que añade alcalosis metabólica', 'Intubación con ventilación insuficiente'],
      clinica: 'Taquipnea e hiperpnea con un paciente que no parece disneico. En una serie, la acidosis respiratoria apareció en <strong>23 % de los que combinaron salicilato con otros fármacos frente a 2 % de los que tomaron salicilato solo</strong>.',
      criterios_dx: 'Gasometría con cálculo de la brecha aniónica y de la compensación esperada. Un pH alcalino con bicarbonato bajo y brecha elevada es el patrón típico.',
      laboratorio: 'La brecha aniónica tiende a ser más alta cuando domina la alcalosis respiratoria, porque el pH alcalino aumenta la producción de lactato y de cetoácidos.',
      dx_diferencial: 'Sepsis con alcalosis respiratoria y acidosis láctica, insuficiencia hepática, embarazo con cetosis, y la cetoacidosis alcohólica.',
      tx_medico: 'No se corrige la alcalosis respiratoria: <strong>es protectora</strong>, porque mantiene el salicilato ionizado y fuera de los tejidos. Lo que se trata es la acidosis metabólica.',
      tx_farmacologico: 'El bicarbonato se da aunque predomine la alcalosis respiratoria; que el pH esté alcalino no contraindica alcalinizar la orina. Se evita, eso sí, pasar de 7,5 de pH arterial.',
      criterios_uci: 'Aparición de acidosis respiratoria: significa que la compensación se está perdiendo, y suele preceder al deterioro rápido.',
      criterios_tips: 'Si el paciente intoxicado por salicilato deja de hiperventilar, no está mejorando: está claudicando.',
      criterios_trasplante: 'La gasometría se repite cada 2 a 4 horas mientras dure el tratamiento.',
      algoritmo: ['Gasometría de ingreso', 'Calcular brecha aniónica', 'Identificar el patrón mixto', 'Alcalinizar sin frenar la hiperventilación', 'Repetir cada 2 a 4 horas']
    },
    {
      nombre: 'Cuando la brecha aniónica miente', color: '#8a3a2e',
      definicion: 'Hay intoxicaciones graves por salicilato con <strong>brecha aniónica normal o incluso negativa</strong>, y el error es descartar el diagnóstico por eso.',
      fisiopatologia: 'Tres mecanismos. Uno de laboratorio: el salicilato alto <strong>interfiere con algunos analizadores de cloro</strong> y lo reporta falsamente elevado, lo que resta a la brecha. Uno fisiológico: la pérdida urinaria de sales de sodio y potasio de ácidos orgánicos equivale a perder bicarbonato, y produce acidosis hiperclorémica verdadera. Y uno mixto: el vómito añade alcalosis metabólica que enmascara la acidosis.',
      epidemiologia: 'Con un analizador comercial se documentó un <strong>15 % de elevación falsa del cloro</strong> cuando el salicilato superaba 60 mg/dL. El bromuro coingerido produce el mismo artefacto, porque ambos son halogenuros.',
      factores_riesgo: ['Concentración alta de salicilato', 'Vómito abundante', 'Analizador de cloro susceptible', 'Coingesta de compuestos con bromuro'],
      clinica: 'El paciente está igual de grave; lo que cambia es el papel.',
      criterios_dx: 'La sospecha se mantiene por la clínica y la gasometría, no por la brecha. Una brecha <strong>anormalmente baja o negativa</strong> en un paciente con acidosis es en sí misma una pista de interferencia.',
      laboratorio: 'Si la cifra no cuadra, se pide cloro por otro método y se confía en el pH, el bicarbonato y la concentración de salicilato.',
      dx_diferencial: 'Las otras causas de brecha aniónica baja: hipoalbuminemia, mieloma, intoxicación por litio o por bromuro.',
      tx_medico: 'Sin cambios: se trata igual. El tratamiento no se decide por la brecha.',
      tx_farmacologico: 'Alcalinización y resto del esquema según la concentración y el estado clínico.',
      criterios_uci: 'Los mismos criterios clínicos de siempre.',
      criterios_tips: 'Una brecha aniónica demasiado buena para ser cierta, en un paciente con acidosis y taquipnea, es motivo para medir salicilato, no para relajarse.',
      criterios_trasplante: 'Vale la pena saber qué analizador usa el laboratorio del hospital propio: el artefacto depende del equipo.',
      algoritmo: ['Acidosis con brecha normal o baja', 'Revisar el cloro', 'Pedir salicilato', 'Tratar por clínica y pH', 'Repetir la gasometría']
    },
    {
      nombre: 'El pH manda sobre el número', color: '#2f6b6b', figura: 'ph-tejidos',
      definicion: 'El salicilato es un ácido débil con pKa de 3. A pH 7,4 más del 99 % está ionizado y no cruza membranas; al bajar el pH, la fracción no ionizada <strong>se duplica entre 7,4 y 7,2</strong> y entra a las células.',
      fisiopatologia: 'Esa fracción no ionizada atraviesa la membrana y se acumula en cerebro, hígado y otros órganos, donde está el daño. Por eso la acidemia aumenta el volumen de distribución y la toxicidad, mientras que alcalinizar el plasma saca el salicilato de los tejidos y lo atrapa en el suero. El mismo principio, aplicado al túbulo, es la base de la alcalinización urinaria: al subir el pH urinario de 5 a 8, la fracción excretada pasa de <strong>3 % a más del 80 %</strong>.',
      epidemiologia: 'En un estudio prospectivo, la <strong>concentración inicial de salicilato no tuvo ninguna asociación con el desenlace</strong>. Los predictores independientes fueron la edad, con razón de momios de 1,13 por año, y la frecuencia respiratoria, con 1,29 por respiración.',
      factores_riesgo: ['Coingesta de depresores respiratorios', 'Apnea durante la intubación', 'Acidosis metabólica no corregida', 'Hipoalbuminemia', 'Uso crónico previo, con carga tisular alta'],
      clinica: 'La escena desconcertante: el paciente empeora mientras la concentración sérica baja. No es error del laboratorio; el salicilato se fue a los tejidos.',
      criterios_dx: 'Toda concentración se interpreta junto al pH. Una cifra de 60 mg/dL con pH 7,45 y una de 60 con pH 7,15 no son la misma enfermedad.',
      laboratorio: 'Gasometría y salicilato se piden siempre juntos y se leen juntos.',
      dx_diferencial: 'Si el estado mental empeora con concentración baja y pH normal, buscar coingesta, hipoglucorraquia o una causa estructural.',
      tx_medico: 'Mantener el pH arterial en la parte alta: la revisión de urgencias propone una meta de <strong>7,50 a 7,55</strong>, y el algoritmo del NEJM aconseja no pasar de 7,5. Es la misma idea con medio escalón de diferencia.',
      tx_farmacologico: 'Bicarbonato en bolo y en infusión, con potasio suficiente.',
      criterios_uci: 'Cualquier caída del pH es una urgencia en este paciente: anticipa el paso del salicilato al cerebro.',
      criterios_tips: 'La regla de bolsillo: en salicilatos no se trata un número, se trata un pH. El número solo dice cuánto hay; el pH dice dónde está.',
      criterios_trasplante: 'La alcalinización se suspende cuando la concentración vuelve al rango terapéutico y el paciente está asintomático con respiración normal.',
      algoritmo: ['Medir pH y salicilato juntos', 'Alcalinizar el plasma', 'Vigilar que el pH no caiga', 'Si cae, buscar por qué', 'Reevaluar la indicación de diálisis']
    },
    {
      nombre: 'Acúfeno: el primer aviso', color: '#8a6a2e',
      definicion: 'El acúfeno y la hipoacusia son el síntoma más característico y el más temprano, y aparecen cerca del límite superior del rango terapéutico.',
      fisiopatologia: 'Depende de la inhibición de la ciclooxigenasa, el mismo mecanismo que explica la irritación gástrica y la antiagregación. Es reversible al bajar la concentración.',
      epidemiologia: 'Aparece en promedio alrededor de <strong>30 mg/dL</strong>, apenas por encima del rango terapéutico de 15 a 30, y se ha descrito desde <strong>19,6 mg/dL</strong>. En un estudio, el 78 % de los pacientes lo tuvo. Históricamente, antes de poder medir concentraciones, la aspirina para enfermedades reumatológicas se subía hasta que apareciera acúfeno.',
      factores_riesgo: ['Dosis antiinflamatorias altas', 'Insuficiencia renal', 'Edad avanzada, que lo enmascara', 'Hipoacusia previa'],
      clinica: 'En la intoxicación aguda se manifiesta más como <strong>disminución de la audición</strong> que como zumbido. El paciente dice que oye lejano, o sube el volumen.',
      criterios_dx: 'Su presencia apoya el diagnóstico; su ausencia no lo descarta, y en el anciano falta con frecuencia.',
      laboratorio: 'No se necesita audiometría: la utilidad del dato es que obliga a medir salicilato.',
      dx_diferencial: 'Aminoglucósidos, furosemida a dosis alta, quinina, enfermedad de Meniere y presbiacusia.',
      tx_medico: 'Ninguno específico: cede al bajar la concentración.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En el paciente que toma aspirina por artritis y empieza con zumbido o sordera, lo primero que se mide es el salicilato, no el oído.',
      criterios_trasplante: 'Si la hipoacusia no cede con la concentración ya normal, se busca otra causa.',
      algoritmo: ['Acúfeno o hipoacusia nueva', 'Preguntar por aspirina y tópicos', 'Medir salicilato', 'Ajustar o retirar', 'Comprobar que cede']
    },
    {
      nombre: 'El cerebro con glucosa normal', color: '#5a7a6a',
      definicion: 'La encefalopatía del salicilato puede deberse a <strong>glucosa baja en el sistema nervioso central con glucemia normal</strong>, y eso cambia lo que se hace en los primeros minutos.',
      fisiopatologia: 'El desacoplamiento aumenta el consumo cerebral de glucosa y la inhibición de la gluconeogénesis y de la alanina aminotransferasa impide reponerla. La relación habitual de dos tercios entre la glucosa del líquido cefalorraquídeo y la del suero se pierde.',
      epidemiologia: 'La hiperglucemia temprana puede alcanzar <strong>200 a 300 mg/dL</strong> por descarga de adrenalina; después aparece hipoglucemia, y hay casos de hipoglucemia refractaria. Las alteraciones de laboratorio más frecuentes en los ingresos fueron hipopotasemia (25,4 %), acidosis metabólica con brecha elevada (19,1 %) y alcalosis (11,1 %).',
      factores_riesgo: ['Intoxicación crónica', 'Fase tardía de la aguda', 'Ayuno prolongado', 'Niño pequeño'],
      clinica: 'Confusión, agitación o delirio, con glucemia capilar normal. También hay casos con convulsiones.',
      criterios_dx: 'Clínico: se asume hipoglucorraquia ante encefalopatía leve, aunque la glucosa periférica sea normal.',
      laboratorio: 'Glucosa sérica repetida. No se mide glucosa en líquido cefalorraquídeo para esto.',
      dx_diferencial: 'Coingesta de sedantes, hipoglucemia verdadera, edema cerebral, estado posictal y causas estructurales.',
      tx_medico: '<strong>Dextrosa intravenosa aunque la glucemia sea normal</strong>: un bolo de 0,5 a 1 g/kg, y en algunos casos infusión. Dos casos de delirio con glucemia normal mejoraron con dextrosa.',
      tx_farmacologico: 'Dextrosa; benzodiacepinas para las convulsiones, sobre todo si hay polifarmacia y no se sabe qué las causa.',
      criterios_uci: 'Si la encefalopatía no cede con dextrosa y líquidos, es criterio de hemodiálisis.',
      criterios_tips: 'Ante el intoxicado confuso, la dextrosa es barata, rápida y puede ahorrar una diálisis. Pero si el estado mental no mejora, la diálisis ya no se discute.',
      criterios_trasplante: 'Vigilar hipoglucemia tardía en el paciente que deja de comer.',
      algoritmo: ['Encefalopatía en intoxicado', 'Glucemia capilar', 'Dextrosa aunque sea normal', '¿Mejora?', 'Si no, hemodiálisis']
    },
    {
      nombre: 'Edema pulmonar no cardiogénico', color: '#2e5c7a',
      definicion: 'Infiltrado pulmonar bilateral con hipoxemia y corazón normal, en el contexto de intoxicación por salicilato. Es una de las indicaciones de diálisis.',
      fisiopatologia: 'Aumento de la permeabilidad capilar pulmonar. La diuresis forzada lo empeora, y esa es la razón de que el objetivo de los líquidos sea la euvolemia y no forzar la orina.',
      epidemiologia: 'Es más frecuente en la intoxicación crónica y en el paciente mayor. Entre los ingresos por salicilato, el choque circulatorio apareció en <strong>4 %</strong> y la rabdomiólisis en 1,9 %, y las dos se asociaron a más falla orgánica y más mortalidad.',
      factores_riesgo: ['Edad avanzada', 'Intoxicación crónica', 'Diuresis forzada', 'Tabaquismo', 'Concentraciones muy altas'],
      clinica: 'Disnea, estertores e hipoxemia. En el anciano se confunde con insuficiencia cardiaca o neumonía, y ese error retrasa el diagnóstico de la intoxicación.',
      criterios_dx: 'Radiografía de tórax compatible, sin datos de sobrecarga cardiaca.',
      laboratorio: 'Gasometría con hipoxemia. El péptido natriurético ayuda a separar del origen cardiaco.',
      dx_diferencial: 'Edema cardiogénico, neumonía, broncoaspiración y síndrome de dificultad respiratoria aguda de otra causa.',
      tx_medico: 'Oxígeno, y <strong>hemodiálisis si requiere oxígeno suplementario</strong>: es indicación recomendada por EXTRIP sin importar la concentración. La ventilación no invasiva o la cánula de alto flujo reducen el trabajo respiratorio y evitan intubar.',
      tx_farmacologico: 'No se usan diuréticos como en el edema cardiogénico; el paciente suele estar hipovolémico.',
      criterios_uci: 'Hipoxemia que requiere oxígeno, trabajo respiratorio creciente o necesidad de apoyo ventilatorio.',
      criterios_tips: 'Si el paciente con salicilato ya necesita oxígeno, la conversación con nefrología no se pospone a la siguiente concentración.',
      criterios_trasplante: 'Radiografía de control y vigilancia de la oxigenación tras la diálisis.',
      algoritmo: ['Disnea e hipoxemia', 'Radiografía de tórax', 'Descartar origen cardiaco', 'Oxígeno y apoyo no invasivo', 'Hemodiálisis']
    },
    {
      nombre: 'Carbón activado y el bezoar', color: '#8a5a2e',
      definicion: 'El carbón activado es la descontaminación de elección y, a diferencia de otras intoxicaciones, <strong>sigue sirviendo pasadas las dos horas clásicas</strong>.',
      fisiopatologia: 'Cada gramo de carbón adsorbe unos <strong>550 mg de salicilato</strong>. La aspirina en gran cantidad retrasa el vaciamiento gástrico, los comprimidos con capa entérica o de liberación prolongada se disuelven despacio y pueden formar un bezoar: por eso el fármaco sigue en el tubo digestivo horas después.',
      epidemiologia: 'En una serie de 132 presentaciones, el carbón se administró en 36 casos (27 %) y <strong>bajó la concentración pico</strong> de 34,2 a 24,8 mg/L por gramo ingerido. En un estudio se encontraron cantidades grandes de aspirina en el estómago hasta 9 horas después de la ingesta.',
      factores_riesgo: ['Ingesta de gran cantidad', 'Preparado con capa entérica o de liberación prolongada', 'Concentración que sube pese al tratamiento'],
      clinica: 'Se indica si el paciente está alerta y coopera, sin importar cuánto tiempo pasó.',
      criterios_dx: 'La sospecha de bezoar se plantea cuando la concentración sigue subiendo o no baja pese al manejo correcto.',
      laboratorio: 'Concentraciones seriadas: son las que delatan el bezoar.',
      dx_diferencial: 'Absorción dérmica continua y reingesta son las otras dos explicaciones de una concentración que no baja.',
      tx_medico: 'Dosis única de <strong>1 g/kg hasta 100 g en el adulto</strong> y 1 g/kg hasta 50 g en el niño; el NEJM admite hasta 2 g/kg. Dosis múltiples cuando hay bezoar o preparado de liberación modificada: 50 g cada 4 horas por dos dosis más, o 25 g cada 2 horas por tres. Si la concentración no responde al carbón, <strong>irrigación intestinal total</strong> con polietilenglicol por sonda, 20 a 40 mL/kg/h hasta que el efluente salga claro, de 4 a 6 horas.',
      tx_farmacologico: 'El sorbitol se usa a veces con la primera dosis, pero repetirlo empeora los trastornos electrolíticos y los cólicos.',
      criterios_uci: 'Riesgo de broncoaspiración: estado mental alterado, vía aérea desprotegida o vómito incoercible contraindican el carbón.',
      criterios_tips: 'La contraindicación que más se olvida es la hemorragia digestiva inducida por el propio salicilato. La irrigación intestinal no se hace con perforación, íleo, vómito persistente ni sangrado.',
      criterios_trasplante: 'Vigilar que aparezca carbón en las heces: es el indicador de que el tránsito funcionó.',
      algoritmo: ['Paciente alerta y cooperador', 'Carbón 1 g/kg', '¿Capa entérica o bezoar?', 'Dosis múltiples', 'Si no responde, irrigación intestinal']
    },
    {
      nombre: 'Alcalinizar: suero, bicarbonato y potasio', color: '#8c2e3a',
      definicion: 'La alcalinización hace dos cosas a la vez: <strong>saca el salicilato de los tejidos</strong> al alcalinizar el plasma, y <strong>lo atrapa en la orina</strong> al alcalinizar el túbulo. Es el tratamiento central y empieza antes de tener la concentración.',
      fisiopatologia: 'Subir el pH urinario de 6,1 a 8,1 multiplica por 18 la depuración renal. La hipopotasemia bloquea el efecto: el riñón aumenta la bomba de hidrógeno y potasio en el túbulo colector y no logra alcalinizar la orina.',
      epidemiologia: 'En la serie australiana, el bicarbonato se usó en 34 de 132 presentaciones y <strong>acortó la semivida aparente de 13,4 a 9,3 horas</strong>. El déficit de líquidos de la intoxicación grave llega a ser de 4 a 6 litros.',
      factores_riesgo: ['Hipopotasemia no corregida', 'Volumen no repuesto', 'Uso de bicarbonato por vía oral', 'Acetazolamida'],
      clinica: 'La meta visible es la tira de orina con pH mayor de 7,5 y una diuresis de 1 a 1,5 mL/kg/h.',
      criterios_dx: 'Se alcaliniza a todo paciente sintomático con concentración por encima del rango terapéutico, y también en el caso sospechado mientras llega el resultado. La revisión de 2025 fija el umbral en acidosis metabólica, concentración mayor de 30 mg/dL en la aguda o síntomas importantes.',
      laboratorio: 'Gasometría seriada para no pasar de 7,5 a 7,55 de pH arterial, potasio frecuente, calcio ionizado y electrocardiograma.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Primero volumen: Ringer lactato o salina isotónica a <strong>10 a 20 mL/kg/h las primeras 2 horas</strong>, luego ajustar para una diuresis de 1 a 1,5 mL/kg/h. El objetivo es la euvolemia, <strong>nunca forzar la diuresis</strong>, que se asocia a edema pulmonar. El Ringer puede preferirse porque la salina produce acidosis hiperclorémica y baja el pH.',
      tx_farmacologico: 'Dos esquemas publicados. El del NEJM: bolo de <strong>1 mmol/kg</strong> de bicarbonato, luego 3 ámpulas de 44 mmol en 1 litro de glucosada al 5 %, a 1,5 a 2 veces la velocidad de mantenimiento, con 40 mmol de cloruro de potasio si no hay lesión renal ni oliguria. El de la revisión de 2025: bolo de <strong>1 a 2 mEq/kg</strong>, luego 150 mEq en 1 litro de glucosada al 5 % a 2 a 3 mL/kg/h, con 40 a 60 mEq de potasio. <strong>El bicarbonato oral está contraindicado</strong>: sube el pH de la luz intestinal y acelera la disolución de los comprimidos.',
      criterios_uci: 'Un estudio de urgencias encontró que quienes recibieron bicarbonato antidotal tuvieron más eventos cardiovasculares adversos, prolongación tardía del QT y mortalidad; el diseño no permite decir si fue el bicarbonato o la gravedad de la intoxicación, pero <strong>obliga a monitorizar</strong>.',
      criterios_tips: 'La acetazolamida alcaliniza la orina pero <strong>no se usa</strong>: produce acidemia sistémica, desplaza el salicilato de la albúmina e interfiere con su secreción tubular. Es el error elegante de este tema.',
      criterios_trasplante: 'Se suspende cuando el salicilato baja de 40 mg/dL, el pH se normaliza, la acidosis cede y el paciente está asintomático con respiración normal.',
      algoritmo: ['Volumen primero', 'Bolo de bicarbonato', 'Infusión con potasio', 'pH urinario mayor de 7,5', 'Vigilar pH arterial y potasio', 'Suspender al normalizar']
    },
    {
      nombre: 'Hemodiálisis: a quién y cuándo', color: '#5a4a7a', figura: 'umbrales-dialisis',
      definicion: 'El salicilato es un tóxico casi ideal para dializar: <strong>138 dalton, hidrosoluble, volumen de distribución de 0,2 L/kg</strong> y fracción libre que crece justo cuando la concentración es tóxica.',
      fisiopatologia: 'La hemodiálisis intermitente es la modalidad preferida porque su depuración es la más alta. Además corrige la acidosis, los electrolitos y el volumen. La hemoperfusión y las terapias continuas son alternativas aceptables si no hay hemodiálisis o el paciente está inestable; en el neonato se acepta la exanguinotransfusión.',
      epidemiologia: 'EXTRIP revisó 84 artículos con datos de 143 pacientes y 14 muertes, y todas sus recomendaciones quedaron con calidad de evidencia <strong>muy baja (grado D)</strong>. En una revisión de fatalidades, la mayoría tuvo concentraciones pico <strong>menores de 100 mg/dL</strong>, el umbral que más se cita.',
      factores_riesgo: ['Alteración del estado mental', 'Insuficiencia renal', 'Edad avanzada', 'Coingestas', 'Edema pulmonar'],
      clinica: 'La decisión se toma por el paciente, no por el número. En una serie de intubados por intoxicación grave, con más de 80 mg/dL, <strong>murieron todos los que no se dializaron</strong> frente a 83,3 % de supervivencia entre los dializados.',
      criterios_dx: 'Criterios que no dependen de la cifra: <strong>alteración del estado mental, hipoxia que requiere oxígeno suplementario y falta de respuesta al tratamiento estándar</strong>. Criterios por cifra, y aquí las dos fuentes no coinciden. El algoritmo del NEJM: más de 90 mg/dL sin importar síntomas, o más de 80 si la función renal está alterada. EXTRIP: recomienda por encima de <strong>100 mg/dL</strong> y sugiere por encima de 90; con función renal alterada recomienda por encima de 90 y sugiere por encima de 80. Y sugiere dializar con <strong>pH de 7,20 o menor</strong> aunque no haya otra indicación.',
      laboratorio: 'Concentraciones durante y después de la sesión. La hemodiálisis se continúa hasta la mejoría clínica y, si hay concentraciones disponibles, hasta que baje de <strong>19 mg/dL</strong>.',
      dx_diferencial: 'Si el estado mental alterado se explica por una coingesta o cede con dextrosa, y la concentración no es alta, puede no hacer falta dializar.',
      tx_medico: 'La alcalinización no sustituye a la diálisis en el paciente con criterio, pero se mantiene antes y se reanuda después si sigue sintomático. Durante la sesión no hace falta alcalinizar la orina.',
      tx_farmacologico: 'Puede requerirse <strong>más de una sesión</strong> si la carga digestiva es grande y la absorción continúa.',
      criterios_uci: 'Todo paciente con criterio de diálisis se maneja en unidad de cuidados intensivos.',
      criterios_tips: 'La trampa de este tema: esperar a que la cifra cruce 100 mg/dL en un paciente confuso. Las fatalidades revisadas tenían, en su mayoría, menos de eso.',
      criterios_trasplante: 'Concentración de control después de la sesión, por el riesgo de rebote.',
      algoritmo: ['¿Estado mental alterado?', '¿Hipoxia con oxígeno?', '¿pH 7,20 o menor?', '¿Concentración sobre el umbral?', 'Hemodiálisis intermitente', 'Control posterior']
    },
    {
      nombre: 'La intubación que mata', color: '#8a3a2e',
      definicion: 'Intubar a un intoxicado por salicilato es una de las decisiones más peligrosas de la toxicología clínica, y la razón es puramente fisiológica.',
      fisiopatologia: 'La hiperventilación del paciente es lo que lo mantiene vivo: alcaliniza el plasma y mantiene el salicilato fuera del cerebro. La <strong>apnea breve de la secuencia de intubación</strong> sube el dióxido de carbono, baja el pH y empuja el salicilato a los tejidos. La sedación y la parálisis hacen lo mismo de forma sostenida si el ventilador no reproduce esa ventilación minuto.',
      epidemiologia: 'En las series de intoxicación grave, la intubación marca el punto donde muchos pacientes se deterioran. No hay guías ni evidencia aleatorizada que digan cómo hacerla mejor.',
      factores_riesgo: ['Coingesta de sedantes u opioides', 'Convulsiones', 'Vómito incoercible', 'Ventilador programado con parámetros estándar', 'Operador con poca experiencia'],
      clinica: 'Indicaciones reales: incapacidad de proteger la vía aérea, hipercapnia grave o claudicación respiratoria. <strong>La sola alteración del estado mental no es indicación</strong>; en ese paciente lo que corresponde es dializar.',
      criterios_dx: 'Gasometría que documenta hipoventilación, no el aspecto del paciente.',
      laboratorio: 'Gasometría inmediatamente antes y después de intubar.',
      dx_diferencial: 'Antes de intubar, considerar si la agitación cede con dextrosa o si el apoyo no invasivo basta.',
      tx_medico: 'Si se puede evitar, se evita: cánula de alto flujo o ventilación no invasiva para bajar el trabajo respiratorio. La sedación química y la sujeción física comparten el mismo riesgo. La ketamina puede servir cuando hace falta sedar para colocar un catéter, aunque también puede reducir el volumen corriente.',
      tx_farmacologico: 'Si la intubación es inevitable: <strong>bolo de 2 mEq/kg de bicarbonato de 5 a 10 minutos antes</strong>, preoxigenación y ventilación con bolsa para optimizar el pH, el operador más experimentado para lograrlo al primer intento, y conexión inmediata al ventilador con <strong>ventilación minuto alta</strong>, igual a la que el paciente tenía antes de la inducción. Se considera la intubación en secuencia diferida o con el paciente despierto para minimizar la apnea.',
      criterios_uci: 'Todo paciente intubado por salicilato va a terapia intensiva y, casi siempre, a diálisis.',
      criterios_tips: 'La orden que debe quedar escrita en el ventilador: reproducir la frecuencia y el volumen corriente previos, no los parámetros protectores habituales. Esa frase ha salvado vidas.',
      criterios_trasplante: 'Los parámetros se normalizan conforme cede la acidosis metabólica, no antes.',
      algoritmo: ['¿Es realmente inevitable?', 'Bicarbonato 2 mEq/kg antes', 'Preoxigenar y optimizar el pH', 'El operador más experto', 'Conectar y ventilar alto', 'Hemodiálisis']
    },
    {
      nombre: 'Rebote, vigilancia y alta', color: '#3f6b52',
      definicion: 'La concentración puede <strong>volver a subir después de una sesión de diálisis</strong> o durante el tratamiento, porque el salicilato sigue llegando del tubo digestivo o de los tejidos.',
      fisiopatologia: 'La redistribución desde los tejidos y la absorción continuada del contenido gástrico o de la piel explican el rebote. La diálisis de baja eficiencia y duración prolongada retira menos por unidad de tiempo y deja más margen para que ocurra.',
      epidemiologia: 'Un caso publicado de ingesta de <strong>300 tabletas de aspirina</strong> llegó con 98,2 mg/dL y alteración del estado mental; con diálisis de baja eficiencia la concentración rebotó a <strong>129</strong> horas después, con más confusión, y requirió hemodiálisis convencional. En el caso de intoxicación tópica crónica, en cambio, la hemodiálisis intermitente de alto flujo no produjo rebote.',
      factores_riesgo: ['Ingesta masiva o con bezoar', 'Exposición dérmica no descontaminada', 'Modalidad de baja eficiencia', 'Suspender la alcalinización demasiado pronto'],
      clinica: 'El paciente que estaba mejorando vuelve a confundirse. Eso basta para repetir la concentración y la gasometría.',
      criterios_dx: 'Concentración de control después de cada sesión y ante cualquier cambio clínico.',
      laboratorio: 'Laboratorio cada 2 a 4 horas en el paciente grave.',
      dx_diferencial: 'Coingesta de acción prolongada, hipoglucemia tardía, lesión intracraneal.',
      tx_medico: 'Reanudar la alcalinización después de la diálisis si el paciente sigue sintomático o la concentración está pendiente, y repetir la sesión si hace falta.',
      tx_farmacologico: 'Reponer potasio y magnesio con generosidad durante toda la fase de alcalinización.',
      criterios_uci: 'El rebote con deterioro neurológico devuelve al paciente a la indicación de diálisis.',
      criterios_tips: 'No se da de alta por una sola concentración en descenso. Se da de alta por concentración en descenso sostenido, estado ácido-base normal y paciente asintomático con respiración normal.',
      criterios_trasplante: 'Valoración de salud mental antes del alta en toda ingesta voluntaria, y revisión del botiquín completo en la intoxicación crónica.',
      algoritmo: ['Concentración tras la diálisis', 'Vigilar estado mental', 'Repetir laboratorio cada 2 a 4 horas', '¿Rebote?', 'Reanudar alcalinización o dializar', 'Alta con descenso sostenido']
    },
    {
      nombre: 'Quién se complica', color: '#6b4a7a',
      definicion: 'No todos los intoxicados corren el mismo riesgo, y lo que predice el desenlace no es lo que uno esperaría.',
      fisiopatologia: 'La falla orgánica refleja la profundidad del desacoplamiento y de la hipoperfusión. La rabdomiólisis añade mioglobinuria al riñón ya comprometido por la hipovolemia.',
      epidemiologia: 'En 13 805 ingresos por intoxicación por salicilato, la <strong>rabdomiólisis apareció en 1,9 %</strong> y el <strong>choque circulatorio en 4 %</strong>, y ambos se asociaron de forma independiente a más falla orgánica, más mortalidad, más estancia y más costo. En la cohorte prospectiva de urgencias, el 20,8 % tuvo un desenlace grave definido como acidemia, diálisis o muerte.',
      factores_riesgo: ['Para rabdomiólisis: edad mayor de 20 años, sexo masculino, depleción de volumen, hipopotasemia, sepsis y convulsiones', 'Para choque: edad avanzada, sexo femenino, sobredosis concurrente de psicotrópicos, anemia, insuficiencia cardiaca, depleción de volumen, rabdomiólisis, convulsiones, hemorragia digestiva y sepsis', 'Para mortalidad: edad mayor de 30 años, diabetes, hiponatremia, arritmias ventriculares y falla orgánica'],
      clinica: 'La falla renal es la disfunción orgánica más frecuente. La hipotensión que no responde a líquidos, sobre todo en el crónico, imita una sepsis y requiere vasopresores.',
      criterios_dx: 'Creatincinasa en el paciente con convulsiones, agitación prolongada o rigidez muscular; la irritabilidad neuromuscular con rigidez extrema es poco común pero contribuye a la hipertermia.',
      laboratorio: 'Creatincinasa, mioglobina urinaria, función renal, lactato y electrolitos.',
      dx_diferencial: 'Sepsis, síndrome neuroléptico maligno, síndrome serotoninérgico y golpe de calor comparten hipertermia y rigidez.',
      tx_medico: 'Reposición agresiva de volumen, vasopresores si la hipotensión persiste pese a los líquidos, y diálisis con umbral bajo cuando hay falla renal.',
      tx_farmacologico: 'Nada específico para la rabdomiólisis más allá del volumen y la corrección electrolítica.',
      criterios_uci: 'Choque, falla renal, rabdomiólisis o cualquier falla orgánica.',
      criterios_tips: 'Edad y frecuencia respiratoria predicen el desenlace; la concentración inicial, no. Es el dato más contraintuitivo del tema y el que más cambia la conducta en el triage.',
      criterios_trasplante: 'Vigilancia de la función renal al alta en quien tuvo lesión renal aguda.',
      algoritmo: ['Estratificar por edad y frecuencia respiratoria', 'Lactato de ingreso', 'Creatincinasa si hubo convulsión o rigidez', 'Volumen y vasopresores', 'Diálisis con umbral bajo']
    }
  ],
  clasificacion: {
    compensada_descompensada: 'Las cifras que gobiernan el tema, con su fuente. Primero las franjas de concentración: <strong>15 a 30 mg/dL</strong> es el rango terapéutico antiinflamatorio (1,1 a 2,2 mmol/L), donde ya puede empezar el acúfeno; por encima de <strong>30 mg/dL</strong> en la intoxicación aguda, la revisión de urgencias de 2025 propone iniciar bicarbonato en el paciente sintomático; de <strong>40 a 50 mg/dL</strong>, a una o dos horas de una ingesta única, aparecen acúfeno, vértigo, náusea, vómito e hiperpnea; de <strong>50 a 70 mg/dL</strong> la intoxicación es grave, con fiebre, sudoración, apatía e incoordinación; y por encima de <strong>75 mg/dL</strong> hay riesgo de alucinaciones, convulsiones, edema cerebral, coma, edema pulmonar no cardiogénico y colapso cardiovascular. Dos umbrales más que conviene tener juntos: la exposición aguda tóxica se define en <strong>150 mg/kg en menos de 8 horas</strong>, y la hemodiálisis se suspende al bajar de <strong>19 mg/dL</strong>, mientras que la alcalinización se suspende al bajar de 40. Y la advertencia que vale más que todas las cifras: en la intoxicación crónica los síntomas aparecen con concentraciones más bajas, y en una revisión de fatalidades la mayoría tuvo concentraciones pico <strong>menores de 100 mg/dL</strong>. Donde el algoritmo del NEJM y EXTRIP no coinciden, aparecen los dos.',
    escalas: [
      { nombre: 'Cuánto salicilato ingirió', componentes: 'Producto · cantidad · peso', formula: 'Multiplica la cantidad por el contenido del producto (aspirina de 81, 325 o 500 mg por tableta; aceite de gaulteria al 98 %, 1400 mg por mL; subsalicilato de bismuto, 8,7 mg por mL) y divide entre el peso.', interpretacion: 'Compara el resultado con los 150 mg/kg que definen la exposición aguda tóxica, y con la dosis terapéutica de 10 mg/kg por toma y 40 a 60 mg/kg al día. La dosis no predice la gravedad: no hay nomograma para salicilatos.' },
      { nombre: 'Concentración: unidades y franja', componentes: 'Concentración reportada · unidad', formula: 'Convierte entre mg/dL, mg/L y mmol/L con el peso molecular del salicilato, 138,12, y sitúa la cifra en su franja clínica.', interpretacion: 'Evita el error de leer 300 mg/L como 300 mg/dL, y recuerda en cada franja lo que esa cifra significa y lo que no descarta.' },
      { nombre: 'Ácido-base en salicilatos', componentes: 'pH · pCO2 · bicarbonato · sodio · cloro · albúmina', formula: 'Calcula la brecha aniónica corregida por albúmina y compara la pCO2 con la compensación esperada de Winter (1,5 x bicarbonato + 8, con margen de 2).', interpretacion: 'Identifica el patrón mixto de alcalosis respiratoria con acidosis metabólica, avisa cuando la brecha baja sugiere cloro falsamente elevado, y señala la acidosis respiratoria como claudicación.' },
      { nombre: 'Alcalinización por peso', componentes: 'Peso · encefalopatía · función renal', formula: 'Traduce a mililitros y miliequivalentes los dos esquemas publicados: el del NEJM (bolo de 1 mmol/kg y 132 mmol en 1 L de glucosada al 5 %) y el de la revisión de 2025 (bolo de 1 a 2 mEq/kg y 150 mEq en 1 L a 2 a 3 mL/kg/h).', interpretacion: 'Da las cifras de líquidos, bicarbonato, potasio y dextrosa para ese paciente, con las metas de pH urinario mayor de 7,5 y pH arterial de 7,50 a 7,55, y las dos contraindicaciones que más se olvidan.' },
      { nombre: '¿Hemodiálisis?', componentes: 'Estado mental · hipoxia · respuesta al tratamiento · concentración · pH · función renal', formula: 'Cruza los criterios clínicos con los umbrales por concentración del NEJM y de EXTRIP, ajustados por la función renal.', interpretacion: 'Responde sí o no, dice por cuál criterio, y muestra las dos fuentes cuando discrepan. Toda la evidencia de EXTRIP para salicilatos es de calidad muy baja, grado D.' }
    ]
  },
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas cada vez que se entra al cuarto: ¿cómo respira?, ¿cómo está el pH?, ¿la concentración sigue bajando?',
    parametros: [
      'Salicilato sérico cada 2 horas mientras la concentración suba, y después hasta el descenso sostenido',
      'Gasometría cada 2 a 4 horas en el paciente grave: lo que manda es el pH, no la cifra',
      'Potasio con cada gasometría: sin potasio normal no se consigue orina alcalina',
      'pH urinario con tira cada hora al inicio de la alcalinización, con meta mayor de 7,5',
      'Diuresis de 1 a 1,5 mL/kg/h, sin forzarla, por el riesgo de edema pulmonar',
      'Frecuencia respiratoria contada a pie de cama: si deja de hiperventilar, es alarma y no mejoría',
      'Estado mental en cada valoración, y glucosa capilar si aparece confusión',
      'Concentración de control después de cada sesión de diálisis, por el rebote',
      'Calcio ionizado y electrocardiograma en quien recibe bicarbonato'
    ],
    criterios_uci_general: 'Toxicidad grave, alteración del estado mental, hipoxia que requiere oxígeno, acidemia, necesidad de vasopresores o de apoyo ventilatorio, o simplemente la necesidad de laboratorio cada 2 a 4 horas. Todo paciente con criterio de diálisis y todo paciente intubado va a terapia intensiva.',
    criterios_tips_general: 'Para el alta: descenso sostenido de la concentración, estado ácido-base normal y paciente asintomático con frecuencia y esfuerzo respiratorios normales. No se da de alta por una sola cifra en descenso, sobre todo si el preparado era de liberación modificada.',
    criterios_trasplante_general: 'Centro toxicológico desde el principio, en todo caso sospechado o confirmado. Nefrología en cuanto se plantee la diálisis, no cuando ya haga falta la máquina. Valoración de salud mental antes del alta en toda ingesta voluntaria, y revisión del botiquín completo en la intoxicación crónica.',
    prevencion: '<strong>En el anciano</strong>: revisar todos los productos del botiquín, incluidos los tópicos y los remedios para el estómago, porque el subsalicilato de bismuto y las cremas de salicilato de metilo son las dos fuentes que nadie declara; y conciliar la medicación en cada contacto cuando hay varios prescriptores, para evitar la aspirina duplicada. <strong>Con los tópicos</strong>: no combinar crema de salicilato y calor local, y no aplicarla sobre piel irritada o con la barrera rota. <strong>En casa con niños</strong>: el aceite de gaulteria se guarda fuera de su alcance, porque su sabor dulce y su concentración lo hacen peligroso en cantidades pequeñas. <strong>En urgencias</strong>: en toda sobredosis se piden salicilato y paracetamol aunque el paciente nombre otro fármaco.'
  }
};

export const compCites = {
  'El ácido que desacopla': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [2], laboratorio: [1, 2], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [1] },
  'Aguda y crónica: dos enfermedades': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [6], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [6] },
  'De dónde sale el salicilato': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [2, 7], criterios_dx: [2], laboratorio: [2, 7], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [7], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [1] },
  'La cinética que cambia de orden': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [2] },
  'El trastorno mixto': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2] },
  'Cuando la brecha aniónica miente': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [2] },
  'El pH manda sobre el número': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [5], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [1] },
  'Acúfeno: el primer aviso': { definicion: [2], fisiopatologia: [2], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [1], tx_medico: [2], criterios_tips: [2], criterios_trasplante: [2] },
  'El cerebro con glucosa normal': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [2], criterios_dx: [2], laboratorio: [1], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [1] },
  'Edema pulmonar no cardiogénico': { definicion: [1, 3], fisiopatologia: [1], epidemiologia: [10, 11], factores_riesgo: [1, 11], clinica: [1], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2, 3], tx_farmacologico: [1], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [2] },
  'Carbón activado y el bezoar': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1, 4], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1], laboratorio: [2], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Alcalinizar: suero, bicarbonato y potasio': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 4], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_uci: [12], criterios_tips: [1], criterios_trasplante: [1] },
  'Hemodiálisis: a quién y cuándo': { definicion: [1, 9], fisiopatologia: [1, 3, 9], epidemiologia: [2, 3], factores_riesgo: [2, 3], clinica: [2], criterios_dx: [1, 2, 3], laboratorio: [2, 3], dx_diferencial: [2], tx_medico: [1, 3], tx_farmacologico: [1], criterios_uci: [3], criterios_tips: [2], criterios_trasplante: [8] },
  'La intubación que mata': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [1], laboratorio: [2], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2] },
  'Rebote, vigilancia y alta': { definicion: [8], fisiopatologia: [1, 8], epidemiologia: [7, 8], factores_riesgo: [2, 8], clinica: [8], criterios_dx: [8], laboratorio: [2], dx_diferencial: [2], tx_medico: [3, 8], tx_farmacologico: [8], criterios_uci: [8], criterios_tips: [2], criterios_trasplante: [1] },
  'Quién se complica': { definicion: [5], fisiopatologia: [1, 10], epidemiologia: [5, 10, 11], factores_riesgo: [2, 10, 11], clinica: [1, 2], criterios_dx: [1], laboratorio: [10], dx_diferencial: [2], tx_medico: [1, 11], tx_farmacologico: [10], criterios_uci: [11], criterios_tips: [5], criterios_trasplante: [2] }
};

export const estigmasTitulo = 'Pistas en la cabecera';
export const estigmas = [
  { s: 'Taquipnea sin disnea aparente', p: 'Estímulo bulbar directo', desc: 'Contarla a pie de cama, no leerla.' },
  { s: 'Acúfeno o audición disminuida', p: 'Primer aviso del salicilato', desc: 'Desde 19,6 mg/dL.' },
  { s: 'Fiebre sin foco infeccioso', p: 'Desacoplamiento mitocondrial', desc: 'Más de 40 grados es preterminal.' },
  { s: 'Alcalosis respiratoria inexplicada', p: 'Medir salicilato', desc: 'Aunque no haya antecedente.' },
  { s: 'Brecha aniónica normal con acidosis', p: 'Cloro falsamente alto', desc: 'No descarta el diagnóstico.' },
  { s: 'Anciano confuso con caídas e hipoacusia', p: 'Salicilismo crónico', desc: 'Preguntar por el estómago y la piel.' },
  { s: 'El paciente empeora y la cifra baja', p: 'Salicilato que entró al tejido', desc: 'Revisar el pH.' },
  { s: 'Deja de hiperventilar', p: 'Claudicación, no mejoría', desc: 'Alarma inmediata.' },
  { s: 'Delirio con glucemia normal', p: 'Hipoglucorraquia', desc: 'Dextrosa antes de concluir.' },
  { s: 'Concentración que sube tras la diálisis', p: 'Rebote', desc: 'Repetir sesión o alcalinizar.' }
];

// Las claves son EXACTAMENTE el `nombre` de cada escala: el motor las busca asi para pintar la
// cita y el boton de la calculadora, y una clave que no coincide se descarta sin aviso.
export const escalaRefs = {
  'Cuánto salicilato ingirió': [1, 2],
  'Concentración: unidades y franja': [1, 2],
  'Ácido-base en salicilatos': [1, 2, 3],
  'Alcalinización por peso': [1, 2],
  '¿Hemodiálisis?': [1, 2, 3]
};
export const escalaCalc = {
  'Cuánto salicilato ingirió': 'dosisSalicilato',
  'Concentración: unidades y franja': 'nivelSalicilato',
  'Ácido-base en salicilatos': 'acidoBaseSalicilato',
  'Alcalinización por peso': 'alcalinizacion',
  '¿Hemodiálisis?': 'dialisisSalicilato'
};

export const compGroups = [
  { title: 'El ácido que desacopla', items: ['El ácido que desacopla', 'Aguda y crónica: dos enfermedades', 'De dónde sale el salicilato', 'La cinética que cambia de orden'] },
  { title: 'Las dos respiraciones', items: ['El trastorno mixto', 'Cuando la brecha aniónica miente', 'El pH manda sobre el número', 'Acúfeno: el primer aviso'] },
  { title: 'Reconocerlo sin historia', items: ['El cerebro con glucosa normal', 'Edema pulmonar no cardiogénico'] },
  { title: 'Descontaminar, alcalinizar, dializar', items: ['Carbón activado y el bezoar', 'Alcalinizar: suero, bicarbonato y potasio', 'Hemodiálisis: a quién y cuándo', 'La intubación que mata'] },
  { title: 'Después', items: ['Rebote, vigilancia y alta', 'Quién se complica'] }
];

export const complicacionesIntro = 'Dieciséis fichas: el mecanismo que explica todo lo demás, las tres maneras en que la cifra engaña, lo que se ve cuando no hay antecedente, los cuatro pilares del tratamiento y lo que queda después.';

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

export const diagnosticoIntro = 'El diagnóstico se sostiene en la gasometría y en el estado mental. La concentración acompaña, pero engaña temprano, engaña en el crónico y engaña cuando baja.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Reconocerlo' },
  { id: 'clasificacion', label: 'Umbrales' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita diaria' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Sospecha de salicilato', color: '#8a5a2e', target: 'definicion' },
  branches: [
    { title: 'Antecedente claro', sub: 'Ingesta aguda', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Carbón si está alerta', sub: '1 g/kg hasta 100 g', color: '#8a5a2e', target: 'complicaciones' },
      { title: 'Líquidos y bicarbonato', sub: 'pH urinario mayor de 7,5', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Sin antecedente', sub: 'Confusión y taquipnea', color: '#2e5c7a', target: 'diagnostico', leaves: [
      { title: 'Gasometría', sub: '¿Alcalosis respiratoria?', color: '#2e5c7a', target: 'diagnostico' },
      { title: 'Medir salicilato', sub: 'Aunque la brecha sea normal', color: '#8a3a2e', target: 'diagnostico' }
    ] },
    { title: 'Ya está grave', sub: 'Estado mental u hipoxia', color: '#5a4a7a', target: 'clasificacion', leaves: [
      { title: 'Hemodiálisis', sub: 'Sin esperar la cifra', color: '#5a4a7a', target: 'clasificacion' },
      { title: 'Evitar intubar', sub: 'Y si no, ventilar alto', color: '#8a3a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 2, 5], no_invasivos: [1, 2, 5], imagen: [1, 2] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = ['desacoplamiento'];
export const figurasClasificacion = ['umbrales-dialisis'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const OCRE = '#8a5a2e', ROJO = '#8c2e3a', AZUL = '#2e5c7a', MORADO = '#5a4a7a', VERDE = '#3f6b52', LADRILLO = '#8a3a2e', AMBAR = '#8a6a2e';

const efecto = (y, titulo, detalle, color) => `
  <rect x="6" y="${y}" width="468" height="42" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.5"/>
  <rect x="6" y="${y}" width="7" height="42" rx="3.5" fill="${color}"/>
  <text x="22" y="${y + 19}" font-size="13.5" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="22" y="${y + 35}" font-size="12" fill="var(--ink-dim)">${detalle}</text>`;

const fuente = (y, producto, cantidad, color) => `
  <rect x="6" y="${y}" width="468" height="38" rx="6" fill="var(--panel)" stroke="${color}" stroke-width="1.3"/>
  <rect x="6" y="${y}" width="6" height="38" rx="3" fill="${color}"/>
  <text x="20" y="${y + 24}" font-size="13" font-weight="700" fill="var(--ink)">${producto}</text>
  <text x="468" y="${y + 24}" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">${cantidad}</text>`;

export const figuras = {
  'desacoplamiento': {
    titulo: 'Una sola lesión, cinco consecuencias',
    fuente: 'Palmer y Clegg, N Engl J Med 2020; Sidlak y cols., Cureus 2025.',
    html: `<svg viewBox="0 0 480 290" width="100%" role="img" aria-label="El desacoplamiento de la fosforilación oxidativa por salicilato y sus cinco consecuencias clínicas">
      <rect x="110" y="6" width="260" height="40" rx="8" fill="${OCRE}"/>
      <text x="240" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">SALICILATO</text>
      <text x="240" y="39" text-anchor="middle" font-size="11.5" fill="#f3e6d6">Desacopla la fosforilación oxidativa</text>
      <path d="M240 46 L240 58" stroke="${OCRE}" stroke-width="2"/>
      ${efecto(60, 'Calor en vez de ATP', 'Fiebre, sudoración, deshidratación', ROJO)}
      ${efecto(106, 'Glucólisis y lipólisis aceleradas', 'Lactato y cetoácidos: brecha aniónica alta', MORADO)}
      ${efecto(152, 'Glucógeno agotado', 'Hiperglucemia primero, hipoglucemia después', AMBAR)}
      ${efecto(198, 'Estímulo del centro respiratorio', 'Taquipnea e hiperpnea: alcalosis respiratoria', AZUL)}
      ${efecto(244, 'Bicarbonato gastado por el riñón', 'Menos amortiguador cuando llegan los ácidos', VERDE)}
    </svg>`
  },
  'fuentes-salicilato': {
    titulo: 'Cuánto salicilato hay en cada cosa',
    fuente: 'Palmer y Clegg, N Engl J Med 2020; Sidlak y cols., Cureus 2025.',
    html: `<svg viewBox="0 0 480 262" width="100%" role="img" aria-label="Contenido de salicilato de los productos de mostrador más frecuentes">
      <text x="20" y="16" font-size="12.5" font-weight="700" fill="var(--ink-dim)">PRODUCTO</text>
      <text x="468" y="16" text-anchor="end" font-size="12.5" font-weight="700" fill="var(--ink-dim)">SALICILATO</text>
      ${fuente(26, 'Aceite de gaulteria al 98 %', '1400 mg por mL', ROJO)}
      ${fuente(70, 'Aspirina de dosis analgésica', '500 mg por tableta', OCRE)}
      ${fuente(114, 'Aspirina con capa entérica', '325 mg por tableta', AMBAR)}
      ${fuente(158, 'Aspirina de dosis baja', '81 mg por tableta', VERDE)}
      ${fuente(202, 'Subsalicilato de bismuto', '8,7 mg por mL', AZUL)}
      <text x="20" y="256" font-size="11.5" fill="var(--ink-dim)">Una cucharada de aceite de gaulteria basta para intoxicar a un niño.</text>
    </svg>`
  },
  'ph-tejidos': {
    titulo: 'Por qué el pH decide dónde está el veneno',
    fuente: 'Palmer y Clegg, N Engl J Med 2020.',
    html: `<svg viewBox="0 0 480 240" width="100%" role="img" aria-label="Efecto del pH sobre la fracción no ionizada del salicilato y su paso a los tejidos">
      <rect x="6" y="10" width="150" height="86" rx="8" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.6"/>
      <text x="81" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">pH 7,2</text>
      <text x="81" y="52" text-anchor="middle" font-size="11.5" fill="var(--ink-dim)">No ionizado</text>
      <text x="81" y="72" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">el doble</text>
      <text x="81" y="88" text-anchor="middle" font-size="11" fill="var(--ink-dim)">Entra al cerebro</text>
      <rect x="165" y="10" width="150" height="86" rx="8" fill="var(--panel)" stroke="${AMBAR}" stroke-width="1.6"/>
      <text x="240" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">pH 7,4</text>
      <text x="240" y="52" text-anchor="middle" font-size="11.5" fill="var(--ink-dim)">Ionizado</text>
      <text x="240" y="72" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">más del 99 %</text>
      <text x="240" y="88" text-anchor="middle" font-size="11" fill="var(--ink-dim)">Se queda en plasma</text>
      <rect x="324" y="10" width="150" height="86" rx="8" fill="var(--panel)" stroke="${VERDE}" stroke-width="1.6"/>
      <text x="399" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">pH 7,5</text>
      <text x="399" y="52" text-anchor="middle" font-size="11.5" fill="var(--ink-dim)">Sale del tejido</text>
      <text x="399" y="72" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">meta</text>
      <text x="399" y="88" text-anchor="middle" font-size="11" fill="var(--ink-dim)">Atrapado en sangre</text>
      <text x="20" y="128" font-size="12.5" font-weight="700" fill="var(--ink-dim)">Y EN LA ORINA, LO MISMO</text>
      <rect x="6" y="138" width="468" height="44" rx="7" fill="var(--panel)" stroke="${AZUL}" stroke-width="1.5"/>
      <text x="24" y="158" font-size="13" font-weight="700" fill="var(--ink)">pH urinario 5</text>
      <text x="24" y="175" font-size="12" fill="var(--ink-dim)">Se excreta el 3 % de la dosis</text>
      <text x="260" y="158" font-size="13" font-weight="700" fill="var(--ink)">pH urinario 8</text>
      <text x="260" y="175" font-size="12" fill="var(--ink-dim)">Se excreta más del 80 %</text>
      <text x="20" y="206" font-size="12" fill="var(--ink-dim)">De 6,1 a 8,1 la depuración se multiplica por 18.</text>
      <text x="20" y="228" font-size="12" fill="var(--ink-dim)">Por eso el paciente puede empeorar mientras la cifra baja.</text>
    </svg>`
  },
  'umbrales-dialisis': {
    titulo: 'Cuándo dializar: las dos fuentes no coinciden',
    fuente: 'Palmer y Clegg, N Engl J Med 2020; EXTRIP (Juurlink y cols.), Ann Emerg Med 2015.',
    html: `<svg viewBox="0 0 480 270" width="100%" role="img" aria-label="Umbrales de hemodiálisis en intoxicación por salicilatos según el NEJM y EXTRIP">
      <rect x="6" y="6" width="468" height="62" rx="8" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.8"/>
      <rect x="6" y="6" width="7" height="62" rx="3.5" fill="${ROJO}"/>
      <text x="22" y="26" font-size="13.5" font-weight="700" fill="var(--ink)">Sin importar la concentración</text>
      <text x="22" y="44" font-size="12" fill="var(--ink-dim)">Alteración del estado mental. Hipoxia que requiere oxígeno.</text>
      <text x="22" y="60" font-size="12" fill="var(--ink-dim)">Falta de respuesta al tratamiento estándar. pH de 7,20 o menor.</text>
      <text x="20" y="90" font-size="12.5" font-weight="700" fill="var(--ink-dim)">POR CONCENTRACIÓN, FUNCIÓN RENAL NORMAL</text>
      <rect x="6" y="98" width="229" height="56" rx="7" fill="var(--panel)" stroke="${AZUL}" stroke-width="1.4"/>
      <text x="20" y="118" font-size="12.5" font-weight="700" fill="var(--ink)">NEJM 2020</text>
      <text x="20" y="140" font-size="17" font-weight="700" fill="var(--ink)">&gt; 90 mg/dL</text>
      <rect x="245" y="98" width="229" height="56" rx="7" fill="var(--panel)" stroke="${MORADO}" stroke-width="1.4"/>
      <text x="259" y="118" font-size="12.5" font-weight="700" fill="var(--ink)">EXTRIP 2015</text>
      <text x="259" y="140" font-size="17" font-weight="700" fill="var(--ink)">&gt; 100, sugiere &gt; 90</text>
      <text x="20" y="176" font-size="12.5" font-weight="700" fill="var(--ink-dim)">POR CONCENTRACIÓN, FUNCIÓN RENAL ALTERADA</text>
      <rect x="6" y="184" width="229" height="56" rx="7" fill="var(--panel)" stroke="${AZUL}" stroke-width="1.4"/>
      <text x="20" y="204" font-size="12.5" font-weight="700" fill="var(--ink)">NEJM 2020</text>
      <text x="20" y="226" font-size="17" font-weight="700" fill="var(--ink)">&gt; 80 mg/dL</text>
      <rect x="245" y="184" width="229" height="56" rx="7" fill="var(--panel)" stroke="${MORADO}" stroke-width="1.4"/>
      <text x="259" y="204" font-size="12.5" font-weight="700" fill="var(--ink)">EXTRIP 2015</text>
      <text x="259" y="226" font-size="17" font-weight="700" fill="var(--ink)">&gt; 90, sugiere &gt; 80</text>
      <text x="20" y="262" font-size="11.5" fill="var(--ink-dim)">Se suspende al bajar de 19 mg/dL, con mejoría clínica.</text>
    </svg>`
  }
};
