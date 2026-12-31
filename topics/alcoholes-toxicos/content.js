// topics/alcoholes-toxicos/content.js - Intoxicación por alcoholes tóxicos (Farmacología Clínica y Toxicología, módulo 141).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Kraut y Mullins 2018, NEJM: la revisión central. Tabla 1 (pesos moleculares, factores osmolales, fuentes,
//       latencias), fórmula de la osmolaridad estimada, algoritmo con los umbrales de antídoto y de diálisis,
//       mortalidades comparadas de etanol y fomepizol, semividas con y sin diálisis, folato y cofactores.
//   [2] Alrashed 2024, Toxics: revisión del metanol. Dosis letal, pico de absorción, cinética, bicarbonato,
//       dosis de etanol en mg/kg y mg/kg/h, ácido folínico, criterios e interrupción de la hemodiálisis.
//   [3] EXTRIP etilenglicol 2023 (Ghannoum, Crit Care): umbrales de depuración extracorpórea por glicolato y
//       brecha aniónica, mortalidad global y del subgrupo, y cuándo detenerla.
//   [4] EXTRIP metanol 2015 (Roberts, Crit Care Med): indicaciones de diálisis por pH, brecha aniónica y
//       concentración según el bloqueador usado, y por que se evita la anticoagulación sistémica.
//   [5] Gallagher y Edwards 2019: revisión de urgencias de los tres alcoholes, con los límites del estudio inicial.
//   [6] Alhusain 2024, BMC Emerg Med: dos brotes en Riad, 22 pacientes vivos a su llegada, mortalidad y secuelas.
//   [7] Megarbane 2010: monografía del fomepizol (dosis, embarazo, pediatría, efectos adversos).
//   [8] McMartin y Brent 2022: farmacocinética del fomepizol en intoxicados (volumen de distribución, semivida en diálisis).
//   [9] Chan y Chan 2018: metanol no declarado en gel para manos, con exposición dérmica y pulmonar.
//   [10] Ahmed 2020, Cureus: etilenglicol con brecha osmolal casi normal. [11] Al-Kasabera 2024, Cureus: etilenglicol
//       grave con 513 mg/dL, diálisis repetida y riesgo renal a largo plazo.
// Lo que el tema resuelve así:
//   - El eje no es el alcohol sino el reloj: la brecha osmolal cae mientras la aniónica sube, y el paciente que
//     llega tarde tiene las dos casi normales. La ficha de las brechas normales existe por eso.
//   - Los umbrales se presentan con su fuente y su discrepancia: el algoritmo del NEJM [1] y EXTRIP [3,4] no
//     coinciden, y el tema lo dice en lugar de promediarlos.
//   - El etanol como antídoto se escribe completo, con sus mililitros, porque en México el fomepizol no siempre está.
//   - El isopropanol lleva su propia ficha para fijar lo contrario del resto: no lleva bloqueador de la ADH.
//   - La revisión de McMartin, Jacobsen y Hovda 2016 (Br J Clin Pharmacol) se dejó fuera a propósito: la licencia
//     de esa editorial no permite el uso que se le daría aquí.
//   - El paracetamol y los insecticidas viven en otros temas; aquí solo aparecen como diferencial de la acidosis.

export const meta = {
  id: 'alcoholes-toxicos',
  titulo: 'Intoxicación por alcoholes tóxicos',
  accent: '#2f6b6b'
};

export const definicionText = `<p style="margin:0 0 14px;">Los alcoholes tóxicos <strong>embriagan pero no envenenan</strong>: lo que mata es el ácido en que los convierte la alcohol deshidrogenasa. El metanol se vuelve <strong>formato</strong>, que ciega; el etilenglicol se vuelve <strong>glicolato y oxalato</strong>, que acidifican y cierran el riñón. El isopropanol es la excepción: embriaga de verdad y no produce ácido.</p>
<p style="margin:0 0 14px;">De ahí sale todo el tratamiento. <strong>Bloquear</strong> la enzima con fomepizol o, si no lo hay, con etanol. <strong>Tamponar</strong> con bicarbonato, que además mantiene al formato ionizado y lejos del nervio óptico. <strong>Dializar</strong> cuando ya hay acidosis grave, daño de órgano o una concentración alta.</p>
<p style="margin:0;">Y una trampa de laboratorio que vale por el tema entero: <strong>las dos brechas se mueven en sentido contrario con el reloj</strong>. La osmolal es alta al principio y baja después; la aniónica es normal al principio y sube después. Un paciente que llega a las 20 horas puede tener las dos casi normales y estar envenenado.</p>`;
export const definicionCite = [1];

export const bibliografia = [
  'Kraut JA, Mullins ME. Toxic Alcohols. N Engl J Med. 2018;378(3):270-280. doi:10.1056/NEJMra1615295',
  'Alrashed M, Aldeghaither NS, Almutairi SY, et al. The Perils of Methanol Exposure: Insights into Toxicity and Clinical Management. Toxics. 2024;12(12):924. doi:10.3390/toxics12120924',
  'Ghannoum M, Gosselin S, Hoffman RS, et al. Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. Crit Care. 2023;27(1):56. doi:10.1186/s13054-022-04227-2',
  'Roberts DM, Yates C, Megarbane B, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement. Crit Care Med. 2015;43(2):461-472. doi:10.1097/CCM.0000000000000708',
  'Gallagher N, Edwards FJ. The Diagnosis and Management of Toxic Alcohol Poisoning in the Emergency Department: A Review Article. Adv J Emerg Med. 2019;3(3):e28. doi:10.22114/ajem.v0i0.153',
  'Alhusain F, Alshalhoub M, Homaid MB, et al. Clinical presentation and management of methanol poisoning outbreaks in Riyadh, Saudi Arabia: a retrospective analysis. BMC Emerg Med. 2024;24(1):64. doi:10.1186/s12873-024-00976-1',
  'Megarbane B. Treatment of patients with ethylene glycol or methanol poisoning: focus on fomepizole. Open Access Emerg Med. 2010;2:67-75. doi:10.2147/OAEM.S5346',
  'McMartin K, Brent J. Analysis of Fomepizole Elimination in Methanol- and Ethylene Glycol-Poisoned Patients. J Med Toxicol. 2022;18(1):19-29. doi:10.1007/s13181-021-00862-3',
  'Chan APL, Chan TYK. Methanol as an Unlisted Ingredient in Supposedly Alcohol-Based Hand Rub Can Pose Serious Health Risk. Int J Environ Res Public Health. 2018;15(7):1440. doi:10.3390/ijerph15071440',
  'Ahmed M, Janikowski C, Huda S, Ahmad A, Morrow L. Ethylene Glycol Poisoning with a Near-Normal Osmolal Gap: A Diagnostic Challenge. Cureus. 2020;12(12):e11937. doi:10.7759/cureus.11937',
  'Al-Kasabera A, Alwarawrah Z, Kumar L, Hatahet S, Dawoud N. Severe Ethylene Glycol Toxicity: Multidisciplinary Management and Long-Term Renal Implications. Cureus. 2024;16(12):e76206. doi:10.7759/cureus.76206'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Apunta a metanol',
      tituloB: 'Apunta a etilenglicol',
      compensada: '<strong>Visión borrosa, "como en una tormenta de nieve", con pupilas midriáticas poco reactivas</strong> y un fondo de ojo con disco hiperémico de bordes borrosos. Antes de eso: malestar, cefalea, náusea, dolor abdominal e hiperpnea. El déficit visual aparece en 29 a 72 % de los casos. Los signos vitales suelen ser normales y la respiración de Kussmaul es rara aun con acidosis grave.',
      descompensada: '<strong>Embriaguez sin olor a alcohol</strong>, seguida de taquipnea y acidosis, y a las 12 a 24 horas falla cardiaca y pulmonar. La <strong>lesión renal aguda llega a las 48 a 72 horas</strong>, con cristaluria por oxalato de calcio: dihidrato temprano, monohidrato tardío. La hipocalcemia por coprecipitación da tetania y QT largo. Puede haber parálisis de pares craneales días después.'
    },
    laboratorio: [
      { prueba: 'Osmolalidad medida por descenso crioscópico', utilidad: 'Es la mitad de la brecha osmolal y hay que pedirla explícitamente. <strong>Debe medirse por crioscopía</strong>: el osmómetro de presión de vapor evapora los alcoholes y no los ve.' },
      { prueba: 'Química con sodio, glucosa y urea', utilidad: 'La otra mitad. Osmolaridad estimada = 2 x Na + urea nitrogenada/2,8 + glucosa/18, todo en mg/dL salvo el sodio. La brecha normal va de 10 a 20 mOsm/kg de agua, y una basal baja o negativa puede esconder un aumento real.' },
      { prueba: 'Gasometría con brecha aniónica', utilidad: 'La acidosis metabólica con brecha elevada es el hallazgo que decide tratar cuando no hay concentración disponible. Sube conforme avanza el metabolismo, así que al principio puede ser normal.' },
      { prueba: 'Etanol sérico', utilidad: 'Imprescindible en dos sentidos: contribuye a la brecha osmolal (2,17 mOsm/kg por cada 10 mg/dL) y <strong>retrasa el envenenamiento</strong>, de modo que la vigilancia de 12 horas solo empieza cuando el etanol ya es indetectable.' },
      { prueba: 'Lactato, con la trampa del glicolato', utilidad: 'El glicolato interfiere con los analizadores de gases y de cabecera y produce un <strong>lactato falsamente alto</strong>: una diferencia grande entre el lactato del gasómetro y el del laboratorio central, la "brecha de lactato", apunta a etilenglicol.' },
      { prueba: 'Creatinina, calcio y examen general de orina', utilidad: 'Oxalato de calcio en el sedimento apoya el etilenglicol, aunque su ausencia no descarta nada. En el metanol, los combustibles con nitrometano falsean la creatinina al alza por interferencia con la reacción de Jaffe.' },
      { prueba: 'Concentración del alcohol por cromatografía de gases', utilidad: 'Es la prueba definitiva y casi nunca llega a tiempo: suele enviarse a otra institución y tardar horas o días. <strong>Nunca se espera para tratar.</strong> Ojo con las unidades: 200 mg/L son 20 mg/dL, el umbral de antídoto.' },
      { prueba: 'Lo que no sirve', utilidad: 'La lámpara de Wood para buscar fluoresceína en orina tiene tantos falsos positivos y negativos que no es fiable. Las tiras de alcohol detectan metanol y etanol, pero el etilenglicol solo por encima de 300 mg/dL. El panel de volátiles habitual <strong>no mide etilenglicol ni dietilenglicol</strong>.' }
    ],
    no_invasivos: [
      { metodo: 'Agudeza visual y fondo de ojo seriados', interpretacion: 'En toda sospecha de metanol, y repetidos. Cualquier <strong>déficit visual nuevo</strong> es por sí solo indicación de hemodiálisis, sin esperar concentraciones. El disco hiperémico de bordes borrosos es la pseudopapilitis del metanol.', cutoff: 'Cualquier déficit' },
      { metodo: 'Electrocardiograma', interpretacion: 'QT largo por hipocalcemia en el etilenglicol, por coprecipitación del oxalato con el calcio. Arritmias en la acidosis grave.', cutoff: 'QT corregido' },
      { metodo: 'Vigilancia de 12 horas con química cada 2 a 4 horas', interpretacion: 'En el paciente asintomático con estado acidobásico normal es el estándar aceptado: la acidosis aparece dentro de ese plazo. Solo cuenta desde que el etanol es indetectable.', cutoff: '12 horas' }
    ],
    imagen: [
      { modalidad: 'Tomografía o resonancia de cráneo', hallazgos: 'En el metanol, <strong>necrosis bilateral del putamen</strong> y a veces hemorragia; es un hallazgo tardío y de mal pronóstico. En la serie de Riad, 6 pacientes tuvieron tomografía anormal.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Edema pulmonar y broncoaspiración, frecuentes en el paciente con alteración del estado de alerta.' }
    ]
  },
  // La pestana "Umbrales" apuntaba a una seccion que el motor no pintaba, porque buildClasificacion
  // exige content.clasificacion.escalas. Se escribe aqui con las cinco calculadoras del tema.
  clasificacion: {
    compensada_descompensada: 'Las cifras que deciden en este tema, con su fuente. <strong>Brecha osmolal</strong>: por encima de 10 mOsm/kg, con antecedente o sospecha fuerte, ya se bloquea la alcohol deshidrogenasa; por debajo de 10 no se descarta nada si pasaron horas, porque el alcohol se consume al metabolizarse. <strong>Brecha aniónica</strong>: sube mientras la osmolal baja, y esa es la secuencia natural del envenenamiento. <strong>Concentraciones</strong>: 20 mg/dL de metanol o de etilenglicol bastan para tratar. Y los umbrales de hemodiálisis del NEJM y de EXTRIP no coinciden del todo, así que aparecen los dos.',
    escalas: [
      { nombre: 'Brecha osmolal y estimación del alcohol', componentes: 'Osmolalidad medida · sodio · glucosa · urea · etanol', formula: 'Osmolaridad estimada igual a 2 x sodio, más urea entre 2,8, más glucosa entre 18; la brecha es la medida menos la estimada, descontando el aporte del etanol.', interpretacion: 'Una brecha mayor de 10 mOsm/kg con sospecha indica bloquear la enzima. Estima además la concentración del alcohol con su factor osmolal. La osmolalidad debe medirse por crioscopía.' },
      { nombre: 'Brecha aniónica corregida', componentes: 'Sodio · cloro · bicarbonato · albúmina', formula: 'Sodio menos cloro menos bicarbonato, sumando 2,5 por cada gramo de albúmina que falta.', interpretacion: 'Mide el ácido ya formado, que es lo que la brecha osmolal no ve. Una brecha alta con osmolal normal significa que el alcohol ya se metabolizó.' },
      { nombre: 'Fomepizol por peso', componentes: 'Peso · tiempo de tratamiento · hemodiálisis', formula: 'Carga de 15 mg/kg, después 10 mg/kg cada 12 horas por cuatro dosis y 15 mg/kg cada 12 horas en adelante; durante la diálisis, cada 4 horas.', interpretacion: 'Da la dosis exacta y el momento de la siguiente, incluido el ajuste que obliga a hacer la diálisis.' },
      { nombre: 'Etanol como antídoto', componentes: 'Peso · bebedor crónico · hemodiálisis', formula: 'Carga y mantenimiento de la solución al 10 % por vía intravenosa, con meta de etanolemia de 100 a 150 mg/dL.', interpretacion: 'Es la alternativa cuando no hay fomepizol. Exige glucosa capilar, etanolemia seriada y vigilancia del estado de alerta.' },
      { nombre: 'Indicación de hemodiálisis', componentes: 'pH · brecha aniónica · concentración · daño de órgano · función renal', formula: 'Cruza los criterios de EXTRIP para metanol y para etilenglicol con el algoritmo del NEJM.', interpretacion: 'Responde sí o no y dice por cuál criterio. El bloqueo de la enzima va igual, y es lo que puede evitar la máquina.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'El veneno es el metabolito', color: '#2f6b6b', figura: 'metabolismo-alcoholes',
      definicion: 'Cinco alcoholes comparten la misma primera reacción. La <strong>alcohol deshidrogenasa</strong> los oxida a su aldehído y la aldehído deshidrogenasa a su ácido. Ese ácido es el veneno, y esa primera enzima es el blanco del antídoto.',
      fisiopatologia: 'Metanol a formaldehído y luego a <strong>ácido fórmico</strong>, que inhibe la citocromo oxidasa: se detiene la fosforilación oxidativa, cae el ATP y sufren primero los órganos de mayor demanda, retina y cerebro. Etilenglicol a glicoaldehído y luego a <strong>glicolato y oxalato</strong>; el oxalato precipita con calcio en pulmón, corazón y riñón. Dietilenglicol a 2-hidroxietoxiacetato. Propilenglicol a lactato D y L. Isopropanol a acetona, que no es un ácido.',
      epidemiologia: 'El consumo mundial de metanol pasa de <strong>225 millones de litros al día</strong>, y los brotes aumentaron en los últimos años. La dosis potencialmente mortal de metanol en el adulto ronda <strong>1 g/kg</strong>. Se coingiere etanol en 10 a 60 % de las intoxicaciones por metanol y etilenglicol.',
      factores_riesgo: ['Bebida adulterada o artesanal', 'Intento suicida', 'Acceso a anticongelante o limpiaparabrisas', 'Gel para manos de procedencia dudosa', 'Ingesta accidental en el niño pequeño'],
      clinica: 'Primero embriaguez, luego el ácido. Esa latencia es la razón de que el paciente llegue cuando ya hay daño: <strong>6 a 24 horas</strong> para el metanol y <strong>12 a 24</strong> para el etilenglicol, y hasta <strong>72 a 96 horas</strong> si coingirió etanol.',
      criterios_dx: 'Antecedente de exposición, embriaguez sin olor a alcohol, o acidosis metabólica con brecha aniónica elevada sin causa. Con cualquiera de los tres se empieza a tratar sin esperar la concentración.',
      laboratorio: 'Química, gasometría, etanol, osmolalidad medida y examen de orina. La concentración confirmatoria se pide, pero no se espera.',
      dx_diferencial: 'Cetoacidosis diabética y alcohólica, acidosis láctica, uremia, salicilatos, paracetamol, hierro y sepsis.',
      tx_medico: 'Vía aérea y ventilación primero: el paciente hiperventilado con acidosis grave se intuba antes de que claudique. El lavado gástrico, el carbón y el jarabe de ipecacuana <strong>no tienen papel</strong> porque la absorción es casi completa en 30 a 90 minutos; solo se considera aspiración por sonda si la ingesta fue grande y llegó en la primera hora.',
      tx_farmacologico: 'Los tres pilares: bloqueador de la alcohol deshidrogenasa, bicarbonato y, según la gravedad, hemodiálisis. Cada uno tiene su ficha.',
      criterios_uci: 'Acidosis grave, inestabilidad hemodinámica o tratamiento con etanol, que exige vigilancia estrecha. Con fomepizol y estabilidad, el paciente puede cuidarse fuera de la unidad.',
      criterios_tips: 'La frase que ordena el tema: el alcohol embriaga, el ácido mata. Por eso el paciente que llega "nada más borracho" a las 2 horas es el que mejor pronóstico tiene si se bloquea la enzima ya.',
      criterios_trasplante: 'Toda ingesta voluntaria sale con valoración de salud mental. Lo visual y lo renal se citan aparte.',
      algoritmo: ['Sospecha por historia, aliento o acidosis', 'Vía aérea y gasometría', 'Bloquear la ADH sin esperar la concentración', 'Bicarbonato si hay acidemia', '¿Hay criterio de diálisis?', 'Cofactores y vigilancia']
    },
    {
      nombre: 'Metanol: el nervio óptico', color: '#8a3a2e',
      definicion: 'El metanol del limpiaparabrisas, del limpiador de carburador, del combustible de camping y del alcohol adulterado. También entra por vía pulmonar y por la piel.',
      fisiopatologia: 'El formato inhibe la citocromo oxidasa en la retina y el nervio óptico, donde la demanda de ATP es enorme. Al fallar la bomba de sodio y potasio se interrumpe la conducción, y de ahí que el déficit visual temprano sea <strong>potencialmente reversible</strong>. La microscopía del nervio muestra edema de las mitocondrias intraaxonales. El formato se elimina por una vía dependiente de folato.',
      epidemiologia: 'Peso molecular 32,04. Cada 10 mg/dL en sangre suben la osmolalidad <strong>3,09 mOsm/kg</strong>, el factor más alto de los cinco. El pico se alcanza en 30 a 90 minutos y la eliminación es de orden cero, de 8,5 a 20 mg/dL por hora, que con antídoto pasa a primer orden con semivida de 22 a 87 horas. En los dos brotes de Riad la mortalidad fue de <strong>17,4 %</strong> y 7 de 12 pacientes valorados por oftalmología (58 %) quedaron con secuela visual.',
      factores_riesgo: ['Bebida adulterada', 'Trabajo con solventes sin ventilación', 'Gel para manos con metanol no declarado, sobre todo si la piel está descamada', 'Niño que bebe de un envase reutilizado'],
      clinica: 'Fase temprana inespecífica: cefalea, mareo, náusea, vómito. Después hiperpnea, anorexia y dolor abdominal, a veces dolor torácico que se confunde con infarto. Y lo propio: <strong>visión borrosa, escotomas, midriasis poco reactiva y pseudopapilitis</strong>. En lo grave, convulsiones, coma y síndrome parkinsoniano tardío.',
      criterios_dx: 'Acidosis con brecha aniónica elevada más brecha osmolal alta en el contexto adecuado, o concentración de metanol mayor de 20 mg/dL. El formato sérico, donde se mida, se correlaciona mejor con el daño de órgano que el metanol mismo.',
      laboratorio: 'Gasometría, brecha aniónica, brecha osmolal, metanol y formato. El volumen corpuscular medio puede estar alto, como signo de tumefacción celular difusa, y la amilasa elevada indica pancreatitis. La biometría suele ser normal.',
      dx_diferencial: 'Neuritis óptica, intoxicación por quinina, cetoacidosis y las otras acidosis con brecha elevada.',
      tx_medico: 'Bloqueo de la enzima, corrección de la acidemia y hemodiálisis según criterio. La alcalinización no es solo para el pH: mantiene el formato ionizado, favorece su excreción urinaria y <strong>reduce su entrada al nervio óptico</strong>.',
      tx_farmacologico: 'Fomepizol o etanol, bicarbonato y <strong>ácido folínico</strong> intravenoso, de 1 mg/kg hasta 50 mg cada 4 horas, que acelera la conversión del formato a dióxido de carbono y agua; si no hay folínico, ácido fólico a la misma dosis. La revisión del NEJM lo escribe como 1 mg/kg de ácido fólico cada 4 a 6 horas.',
      criterios_uci: 'Cualquier déficit visual, coma, convulsión, pH bajo que no corrige, o necesidad de etanol.',
      criterios_tips: 'El déficit visual es, por sí solo, indicación de hemodiálisis en el paciente con acidosis o metanol detectable: no se espera a ver si progresa.',
      criterios_trasplante: 'Oftalmología antes del alta y a las semanas. Las secuelas neurológicas pueden aparecer días o semanas después del episodio.',
      algoritmo: ['Visión borrosa con acidosis', 'Fondo de ojo y agudeza visual', 'Bloquear la ADH', 'Bicarbonato hasta pH mayor de 7,35', 'Hemodiálisis', 'Folínico cada 4 horas']
    },
    {
      nombre: 'Etilenglicol: el riñón', color: '#5a4a7a',
      definicion: 'El anticongelante automotriz, los refrigerantes de motor y los líquidos descongelantes. Es dulce, y por eso lo beben niños y animales; en el adulto suele ser intento suicida o bebida adulterada.',
      fisiopatologia: 'El glicolato es el que acidifica y el que se correlaciona con la gravedad. El oxalato precipita como <strong>oxalato de calcio</strong> en pulmón, corazón y riñón, produce necrosis tubular y consume calcio.',
      epidemiologia: 'Peso molecular 62,07; cada 10 mg/dL suben la osmolalidad 1,60 mOsm/kg. En la revisión sistemática de EXTRIP, con 446 pacientes analizables, la mortalidad global fue de <strong>18,7 %</strong>; en el subgrupo con glicolato de 12 mmol/L o menos (o brecha aniónica de 28 o menos) cayó a <strong>3,6 %</strong>, y ahí la depuración extracorpórea no mejoró el desenlace.',
      factores_riesgo: ['Anticongelante guardado en envase de bebida', 'Intento suicida', 'Trastorno por consumo de alcohol', 'Niño pequeño con acceso al garaje'],
      clinica: 'Tres tiempos que pueden solaparse: <strong>neurológico en las primeras 12 horas</strong> (embriaguez, ataxia, convulsiones), <strong>cardiopulmonar de 12 a 24 horas</strong> y <strong>renal de 48 a 72 horas</strong>. Añade tetania y QT largo por hipocalcemia, y parálisis de pares craneales a veces diferida varios días.',
      criterios_dx: 'Acidosis con brecha elevada, brecha osmolal alta, cristaluria por oxalato y la discrepancia del lactato. La concentración confirma, pero el glicolato o la brecha aniónica son los que guían el tratamiento.',
      laboratorio: 'Química, calcio, gasometría, lactato de dos fuentes, examen general de orina con microscopía y concentración de etilenglicol o de glicolato. Un caso publicado llegó con <strong>513 mg/dL</strong> y requirió varias sesiones de diálisis.',
      dx_diferencial: 'Metanol, cetoacidosis, acidosis láctica, insuficiencia renal de otra causa e hipocalcemia por otras razones.',
      tx_medico: 'Bloqueo de la enzima, bicarbonato, calcio solo si hay tetania o QT largo (repartirlo favorece más precipitación de oxalato) y hemodiálisis según criterio. Con antídoto temprano y antes de que haya acidosis u daño de órgano, <strong>puede evitarse la diálisis</strong>.',
      tx_farmacologico: 'Fomepizol o etanol, bicarbonato, y como cofactores <strong>tiamina y piridoxina</strong>, que desvían el glicolato hacia metabolitos menos tóxicos.',
      criterios_uci: 'Coma, convulsión, lesión renal aguda, acidosis grave o tratamiento con etanol.',
      criterios_tips: 'La "brecha de lactato" es un regalo diagnóstico: el gasómetro de cabecera marca lactato alto y el laboratorio central no lo confirma, porque lo que lee es glicolato.',
      criterios_trasplante: 'Nefrología al alta: los sobrevivientes con lesión renal aguda quedan con riesgo de enfermedad renal crónica y necesitan vigilancia prolongada de la función renal.',
      algoritmo: ['Embriaguez con acidosis y cristales', 'Calcio, QT y función renal', 'Bloquear la ADH', 'Bicarbonato', '¿Glicolato o brecha aniónica altos?', 'Hemodiálisis y seguimiento renal']
    },
    {
      nombre: 'La brecha osmolal', color: '#2e5c7a',
      definicion: 'La diferencia entre la osmolalidad que mide el laboratorio por crioscopía y la que se calcula con sodio, glucosa y urea. Mide <strong>el alcohol todavía sin metabolizar</strong>.',
      fisiopatologia: 'Los alcoholes son moléculas pequeñas y osmóticamente activas. Cuanto menor el peso molecular, más osmoles por miligramo: por eso el metanol sube 3,09 mOsm/kg por cada 10 mg/dL y el etilenglicol solo 1,60.',
      epidemiologia: 'La brecha normal se sitúa entre <strong>10 y 20 mOsm/kg de agua</strong>, pero la basal de una persona puede ser menor de 10 o incluso negativa. El etanol aporta 2,17 mOsm/kg por cada 10 mg/dL y hay que restarlo.',
      factores_riesgo: ['Llegada temprana, antes de metabolizar', 'Coingesta de etanol, que prolonga la brecha alta', 'Ingesta de un alcohol de peso molecular bajo'],
      clinica: 'No aplica.',
      criterios_dx: 'Con el antecedente o la sospecha fuerte, una brecha osmolal mayor de 10 mOsm/kg basta para iniciar el antídoto. La concentración del alcohol puede estimarse dividiendo la brecha entre su factor: para el metanol, brecha dividida entre 0,309 da los mg/dL; para el etilenglicol, entre 0,16.',
      laboratorio: 'Osmolalidad medida por <strong>descenso crioscópico</strong>, no por presión de vapor, más sodio, glucosa y urea nitrogenada de la misma muestra, y etanol.',
      dx_diferencial: 'Acidosis láctica, cetoacidosis, enfermedad renal crónica y el síndrome de la célula enferma elevan ambas brechas sin que haya alcohol tóxico. En un estudio, solo una minoría de los pacientes con las dos brechas altas tenía intoxicación por alcohol tóxico.',
      tx_medico: 'Sirve para decidir tratar y, en la diálisis, para decidir detenerla: cuando no se puede medir metanol, se dializa al menos 8 horas o hasta que la brecha osmolal se normalice en <strong>dos muestras separadas una hora</strong>, descontando el etanol.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Pedir "osmolaridad" sin más suele devolver la calculada por el propio sistema, que no sirve. Hay que pedir la medida y calcular la otra a mano.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Pedir osmolalidad medida y química', 'Calcular 2 x Na + urea/2,8 + glucosa/18', 'Restar la contribución del etanol', '¿Brecha mayor de 10?', 'Estimar la concentración con el factor', 'Decidir el antídoto']
    },
    {
      nombre: 'La brecha aniónica', color: '#8a6a2e',
      definicion: 'Mide lo contrario que la osmolal: <strong>el ácido ya formado</strong>. Sube conforme la enzima trabaja, y es el parámetro con el que EXTRIP decide dializar cuando no hay concentración.',
      fisiopatologia: 'Formato, glicolato y oxalato son aniones no medidos. Además, el formato inhibe la cadena respiratoria y eleva el lactato, de modo que la acidosis tiene dos componentes.',
      epidemiologia: 'La basal de una persona puede variar hasta 10 mmol/L entre el valor más bajo y el más alto, así que quien parte de una brecha baja puede acumular mucho ácido sin salirse del rango normal.',
      factores_riesgo: ['Llegada tardía', 'Ausencia de etanol coingerido, que acelera el metabolismo', 'Ingesta grande'],
      clinica: 'Hiperpnea y disnea como primer motivo de consulta; a veces dolor torácico.',
      criterios_dx: 'En el metanol, EXTRIP considera grave una brecha aniónica mayor de <strong>24 mmol/L</strong>. En el etilenglicol, recomienda depurar con brecha mayor de <strong>27</strong> y lo sugiere entre <strong>23 y 27</strong>, equivalentes a glicolato de 12 y de 8 a 12 mmol/L.',
      laboratorio: 'Sodio, cloro y bicarbonato de la misma muestra. Conviene corregir por albúmina: por cada gramo por debajo de 4 g/dL, la brecha medida subestima en unos 2,5 mmol/L.',
      dx_diferencial: 'El resto de las acidosis con brecha elevada, y en especial salicilatos, que comparten el escenario del intento suicida.',
      tx_medico: 'Bicarbonato intravenoso hasta pH mayor de 7,35. En el metanol pueden hacer falta <strong>400 a 600 mEq</strong> en las primeras horas.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'pH menor de 7,15 o acidosis que no corrige pese a soporte y antídoto.',
      criterios_tips: 'La brecha aniónica y la osmolal no suben a la vez: pedirlas y leerlas juntas es lo que permite situar al paciente en el reloj de su intoxicación.',
      criterios_trasplante: 'Para detener la depuración extracorpórea en el etilenglicol, EXTRIP usa una brecha aniónica menor de 18 mmol/L.',
      algoritmo: ['Gasometría y electrolitos', 'Calcular la brecha y corregir por albúmina', '¿Mayor de 24, o de 27 en etilenglicol?', 'Bicarbonato', 'Avisar a nefrología', 'Repetir cada 2 a 4 horas']
    },
    {
      nombre: 'Cuando las dos brechas son normales', color: '#8c2e3a', figura: 'tijera-brechas',
      definicion: 'La situación que hace perder el diagnóstico: una brecha osmolal normal <strong>no descarta</strong> la intoxicación, y una aniónica normal tampoco.',
      fisiopatologia: 'Es cuestión de tiempo. Temprano hay alcohol y no ácido: osmolal alta, aniónica normal. Tarde hay ácido y poco alcohol: osmolal normal, aniónica alta. En medio, ambas intermedias. Si la basal del paciente era baja, ninguna de las dos llega a salirse del rango.',
      epidemiologia: 'Hay series con pacientes intoxicados cuya brecha osmolal estaba dentro del rango normal, y casos publicados de etilenglicol con brecha <strong>casi normal</strong> en los que el diagnóstico se retrasó o se erró.',
      factores_riesgo: ['Presentación tardía', 'Brecha osmolal basal baja o negativa', 'Brecha aniónica basal baja', 'Historia poco fiable o ausente'],
      clinica: 'Alteración del estado de alerta sin explicación, acidosis leve, o simplemente un paciente del que no se sabe qué tomó.',
      criterios_dx: 'Ninguna combinación de brechas descarta: un intoxicado puede presentarse con brecha osmolal normal o alta y brecha aniónica normal o alta. Lo que decide es la historia, el producto al alcance y la evolución.',
      laboratorio: 'Si las brechas no aclaran, se vigila: química cada 2 a 4 horas durante 12 horas, contadas desde que el etanol es indetectable.',
      dx_diferencial: 'La tentación de cerrar el caso como "intoxicación etílica" o "acidosis de origen no claro" y mandar al paciente a casa.',
      tx_medico: 'Ante la duda razonable, se da la dosis de carga del antídoto mientras llegan los resultados: es barata en riesgo y cara en consecuencias si se omite.',
      tx_farmacologico: 'Carga de fomepizol 15 mg/kg, que no hace daño si luego el diagnóstico se descarta.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Del lado opuesto, una brecha alta tampoco confirma: la mayoría de los pacientes con ambas brechas elevadas tienen otra cosa. Las brechas orientan, no diagnostican.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Brechas no concluyentes', '¿Etanol indetectable?', 'Vigilar 12 horas con química cada 2 a 4', 'Carga de antídoto si la sospecha es fuerte', 'Pedir la concentración', 'Reevaluar la historia']
    },
    {
      nombre: 'Fomepizol', color: '#2f6b6b',
      definicion: 'El 4-metilpirazol, inhibidor competitivo de la alcohol deshidrogenasa con una afinidad <strong>8000 veces la del etanol</strong>. Es el antídoto de elección y está en la lista de medicamentos esenciales de la Organización Mundial de la Salud desde 2013.',
      fisiopatologia: 'Ocupa el sitio activo de la enzima y detiene la producción de aldehído y de ácido. El alcohol original queda intacto en la sangre y se elimina lentamente por vía renal y pulmonar, de ahí que la semivida del metanol llegue a 71 horas bajo fomepizol.',
      epidemiologia: 'Volumen de distribución de 0,66 a 0,68 L/kg en el paciente intoxicado. En hemodiálisis se elimina por cinética de primer orden con semivida de <strong>3 horas</strong>. En Estados Unidos se usó en 90 a 94 % de los casos frente a 5 a 6 % con etanol. Mortalidad comparada: metanol 17,1 % con fomepizol frente a 21,8 % con etanol; etilenglicol <strong>4,1 % frente a 18,1 %</strong>.',
      factores_riesgo: ['Alergia a los pirazoles, que es su única contraindicación', 'Embarazo, donde no se recomienda', 'Disponibilidad y costo, la razón habitual para no usarlo'],
      clinica: 'No aplica.',
      criterios_dx: 'Se indica con metanol o etilenglicol <strong>mayor o igual a 20 mg/dL</strong>, o con historia de ingesta y brecha osmolal mayor de 10, o con sospecha fuerte más dos de estos: pH arterial menor de 7,3, bicarbonato menor de 20 mmol/L, brecha osmolal mayor de 10 y cristales de oxalato en orina.',
      laboratorio: '<strong>No requiere medir concentraciones del antídoto</strong>, a diferencia del etanol. Se vigilan pH, electrolitos, función renal y la concentración del alcohol cuando esté disponible.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Puede administrarse fuera de la unidad de cuidados intensivos en el paciente estable. Se ha tratado con fomepizol solo, sin diálisis, en casos seleccionados sin acidosis ni daño de órgano.',
      tx_farmacologico: '<strong>Carga de 15 mg/kg</strong>, luego <strong>10 mg/kg cada 12 horas</strong> por cuatro dosis y después <strong>15 mg/kg cada 12 horas</strong>, porque induce su propio metabolismo por el citocromo P-450. En hemodiálisis el intervalo se acorta a <strong>cada 4 horas</strong>, o se repone una dosis inmediatamente después de la sesión. Se mantiene hasta que el alcohol baje de 20 mg/dL con pH normal, y la revisión del NEJM acepta un punto final de 20 a 30 mg/dL. Combinarlo con etanol no aporta nada.',
      criterios_uci: 'Lo decide la gravedad, no el fármaco.',
      criterios_tips: 'Es efectivo y seguro en pediatría a las mismas dosis por kilo, pero no se recomienda durante el embarazo. Sus efectos adversos son raros y menos frecuentes que con etanol.',
      criterios_trasplante: 'Al suspenderlo, confirmar que no rebota la acidosis: la redistribución corporal del alcohol o de sus metabolitos puede obligar a volver a dializar.',
      algoritmo: ['Indicación por concentración, brecha o sospecha', 'Carga 15 mg/kg', '10 mg/kg cada 12 horas por 4 dosis', 'Después 15 mg/kg cada 12 horas', 'Cada 4 horas si se dializa', 'Suspender bajo 20 mg/dL con pH normal']
    },
    {
      nombre: 'Etanol cuando no hay fomepizol', color: '#8a6a2e',
      definicion: 'El antídoto clásico. Compite con el metanol y el etilenglicol por la alcohol deshidrogenasa porque tiene mayor afinidad que ellos, aunque mucho menor que el fomepizol. <strong>No está aprobado por la agencia estadounidense para esta indicación</strong> y aun así se usa.',
      fisiopatologia: 'Inhibición competitiva pura: el bloqueo depende de la concentración relativa de etanol y del alcohol tóxico. La meta es una etanolemia de <strong>100 mg/dL</strong>, y si se conoce el metanol, que el etanol en molaridad sea al menos la cuarta parte de la del metanol.',
      epidemiologia: 'Los eventos adversos fueron de <strong>57 % con etanol frente a 12 % con fomepizol</strong>. Fuera de Estados Unidos es el más usado, por disponibilidad y costo.',
      factores_riesgo: ['Hipoglucemia, sobre todo en el niño', 'Depresión del estado de alerta sobre un paciente ya obnubilado', 'Flebitis por las concentraciones altas', 'Gastritis y vómito con la vía oral'],
      clinica: 'No aplica.',
      criterios_dx: 'Las mismas indicaciones que el fomepizol.',
      laboratorio: '<strong>Etanolemia cada 1 a 2 horas</strong> y glucosa capilar seriada. Esa necesidad de medir es su mayor desventaja práctica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Exige <strong>cuidados intensivos</strong>, acceso venoso central para las concentraciones altas y bomba de infusión. El preparado intravenoso debe formularlo la farmacia. Si no hay etanol intravenoso de grado farmacéutico, el <strong>etanol oral funciona</strong>: hay casos resueltos así donde no se disponía de nada más.',
      tx_farmacologico: 'Con etanol al 10 % en glucosa al 5 %: <strong>bolo de 600 a 800 mg/kg</strong> y mantenimiento de <strong>66 a 154 mg/kg por hora</strong>. Como 100 mg/mL es la concentración de esa solución, un adulto de 70 kg recibe alrededor de 490 mL de bolo y 70 mL por hora. Si el paciente ya traía etanolemia mayor de 100 mg/dL, el bolo se omite. <strong>Durante la hemodiálisis el mantenimiento se dobla</strong>, porque el etanol se dializa y, al caer, el metanol vuelve a metabolizarse.',
      criterios_uci: 'Siempre que se use.',
      criterios_tips: 'El error que empeora al paciente dializado es no doblar la infusión: se retira el tóxico por un lado y se reanuda su metabolismo por el otro.',
      criterios_trasplante: 'Se mantiene hasta descartar la ingesta o hasta cumplir los mismos puntos finales de pH y concentración.',
      algoritmo: ['No hay fomepizol', 'Preparar etanol al 10 % en glucosa al 5 %', 'Bolo 600 a 800 mg/kg', 'Mantenimiento 66 a 154 mg/kg por hora', 'Etanolemia cada 1 a 2 horas y glucosa', 'Doblar la dosis durante la diálisis']
    },
    {
      nombre: 'Bicarbonato y cofactores', color: '#3f6b52',
      definicion: 'El bicarbonato no es solo para el pH, y los cofactores no son un adorno: cada alcohol tiene su vitamina.',
      fisiopatologia: 'Al alcalinizar, el ácido fórmico se mantiene ionizado como formato, que atraviesa peor las membranas: se excreta mejor por orina y <strong>entra menos al nervio óptico</strong>. El folato o el folínico aceleran la oxidación del formato a dióxido de carbono y agua a través del tetrahidrofolato. La tiamina y la piridoxina desvían el glicolato hacia metabolitos menos tóxicos.',
      epidemiologia: 'La oxidación del formato depende del tetrahidrofolato hepático, que a su vez depende del folato de la dieta: el desnutrido y el alcohólico crónico están peor equipados para eliminarlo.',
      factores_riesgo: ['Desnutrición', 'Consumo crónico de alcohol', 'Acidemia profunda al llegar'],
      clinica: 'No aplica.',
      criterios_dx: 'Se alcaliniza cuando hay acidemia; la meta al suspender la infusión es un pH arterial o venoso <strong>mayor de 7,35</strong>.',
      laboratorio: 'Gasometría seriada, sodio y potasio. La alcalinización agresiva baja el potasio y el calcio ionizado.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Infusión de bicarbonato, con vigilancia de sobrecarga de volumen y de sodio. En el metanol pueden necesitarse <strong>400 a 600 mEq</strong> en las primeras horas.',
      tx_farmacologico: 'En metanol: <strong>ácido folínico 1 mg/kg hasta 50 mg cada 4 horas</strong> por vía intravenosa, o ácido fólico a la misma dosis si no hay folínico; el NEJM lo escribe como 1 mg/kg cada 4 a 6 horas. En etilenglicol: <strong>tiamina y piridoxina</strong>. En ninguno de los dos el cofactor sustituye al bloqueo de la enzima.',
      criterios_uci: 'Acidemia grave o necesidad de grandes volúmenes de bicarbonato.',
      criterios_tips: 'Conviene decirlo en voz alta en la cabecera: el bicarbonato en el metanol también protege el ojo. Deja de verse como un gesto de laboratorio.',
      criterios_trasplante: 'Los cofactores se mantienen mientras dure el tratamiento antidotal.',
      algoritmo: ['¿Hay acidemia?', 'Bicarbonato en infusión', 'Meta pH mayor de 7,35', 'Folínico cada 4 horas si es metanol', 'Tiamina y piridoxina si es etilenglicol', 'Vigilar potasio y volumen']
    },
    {
      nombre: 'Hemodiálisis: cuándo y hasta cuándo', color: '#8c2e3a', figura: 'tabla-umbrales',
      definicion: 'Los alcoholes y sus metabolitos son pequeños y solubles en agua, así que se dializan bien. La <strong>hemodiálisis intermitente</strong> es la modalidad de elección; las continuas son una alternativa aceptable cuando no hay intermitente.',
      fisiopatologia: 'La diálisis hace dos cosas a la vez: retira el alcohol y su ácido, y corrige la acidemia. Acorta la semivida del metanol de hasta 71 horas con fomepizol a <strong>2,5 horas</strong>, y la del etilenglicol de 16 horas a 2,7.',
      epidemiologia: 'En el etilenglicol con glicolato de 12 mmol/L o menos, la depuración extracorpórea no mejoró el desenlace y la mortalidad fue de 3,6 %: ahí el antídoto basta. En los brotes de Riad, la combinación de fomepizol y hemodiálisis temprana fue lo que los autores señalan como determinante de la mortalidad y de las secuelas visuales.',
      factores_riesgo: ['Llegada tardía con acidosis establecida', 'Déficit visual', 'Lesión renal aguda', 'Concentración muy alta', 'Ingesta mayor de 1 g/kg de metanol'],
      clinica: 'No aplica.',
      criterios_dx: 'El algoritmo del NEJM dializa con cualquiera de estos: <strong>pH menor de 7,3</strong>, metanol mayor de 50 mg/dL, etilenglicol mayor de 50 mg/dL sin antídoto o mayor de 300 mg/dL con antídoto, isopropanol mayor de 500 mg/dL, o lesión renal aguda. EXTRIP es más detallado y no coincide del todo: en metanol, coma, convulsiones, <strong>déficit visual nuevo</strong>, pH menor o igual a 7,15, acidosis que persiste pese a soporte y antídoto, brecha aniónica mayor de 24 mmol/L, o metanol mayor de 70 mg/dL con fomepizol, de 60 con etanol y de 50 sin bloqueador. En etilenglicol, recomienda depurar con glicolato mayor de 12 mmol/L o brecha aniónica mayor de 27, o con coma, convulsiones o lesión renal, y lo sugiere con concentración mayor de 50 mmol/L o brecha osmolal mayor de 50.',
      laboratorio: 'Concentración del alcohol si se puede, brecha aniónica, brecha osmolal, pH y función renal. Durante la sesión hay que ajustar la dosis del antídoto.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Dializador de superficie grande y membrana de alto flujo. <strong>Se evita la anticoagulación sistémica</strong>, porque puede favorecer o agravar una hemorragia intracerebral. Si no hay hemodiálisis intermitente, la terapia continua es la siguiente opción.',
      tx_farmacologico: 'El fomepizol se repone cada 4 horas o justo al terminar la sesión; la infusión de etanol se dobla.',
      criterios_uci: 'Todos los que cumplen criterio de diálisis.',
      criterios_tips: 'Puntos finales: en metanol, concentración menor de 20 mg/dL con mejoría clínica, o al menos 8 horas de sesión si no se puede medir, o brecha osmolal normal en dos muestras separadas una hora. En etilenglicol, brecha aniónica menor de 18 mmol/L o concentración menor de 4 mmol/L. La redistribución desde los tejidos puede obligar a <strong>una segunda sesión</strong>.',
      criterios_trasplante: 'Nefrología al alta cuando hubo lesión renal: el riesgo de enfermedad renal crónica persiste en los sobrevivientes.',
      algoritmo: ['¿pH, concentración, visión o riñón?', 'Hemodiálisis intermitente de alto flujo', 'Sin anticoagulación sistémica', 'Ajustar el antídoto durante la sesión', 'Punto final por concentración o brechas', 'Vigilar rebote y repetir si hace falta']
    },
    {
      nombre: 'Las primeras dos horas, en orden', color: '#a8562a', figura: 'reloj-primeras-horas',
      definicion: 'La secuencia completa, de la puerta a la decisión de dializar, sin esperar ninguna concentración.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'El retraso en tratar empeora el desenlace: es la conclusión que ordena todas las revisiones del tema.',
      factores_riesgo: ['Historia ausente o engañosa', 'Atribuir la acidosis a sepsis o cetoacidosis', 'Esperar la cromatografía', 'No pedir osmolalidad medida'],
      clinica: 'El paciente puede verse solo "borracho" y estar a horas de quedarse ciego.',
      criterios_dx: 'Dos preguntas en voz alta: ¿hay un producto que explique esto? y ¿la acidosis tiene otra causa que la explique mejor? Si la segunda respuesta es no, se trata.',
      laboratorio: 'Paquete inicial: electrolitos, urea, creatinina, glucosa, gasometría venosa o arterial, lactato, etanol, osmolalidad medida y examen general de orina. En todo paciente con sospecha de autolesión, además, electrocardiograma, biometría, transaminasas, lipasa, amilasa, prueba de embarazo, cetonas y salicilatos.',
      dx_diferencial: 'Sepsis, acidosis láctica, cetoacidosis, trauma, salicilatos y paracetamol.',
      tx_medico: '<strong>Vía aérea, ventilación y líquidos</strong>. Intubar al hiperventilado con acidosis grave antes de que se agote. Llamar al centro toxicológico o a nefrología desde el principio, no cuando ya haya que dializar.',
      tx_farmacologico: 'Dosis de carga del antídoto mientras llegan los resultados, y bicarbonato si hay acidemia.',
      criterios_uci: 'Coma, convulsión, pH menor de 7,15, inestabilidad o uso de etanol.',
      criterios_tips: 'El orden importa más que la velocidad: estabilizar, bloquear, tamponar, decidir diálisis, dosificar cofactores. Saltarse el bloqueo para "esperar el nivel" es el error más caro de todo el tema.',
      criterios_trasplante: 'Documentar por escrito qué producto fue, cuánto y a qué hora, porque el resto del manejo se calcula sobre esa hora.',
      algoritmo: ['Vía aérea y gasometría', 'Paquete de laboratorio completo', 'Carga de fomepizol o etanol', 'Bicarbonato si hay acidemia', 'Decidir diálisis', 'Folínico, tiamina o piridoxina']
    },
    {
      nombre: 'Isopropanol: el que no lleva antídoto', color: '#5a7a6a',
      definicion: 'El alcohol para fricciones, el gel para manos y muchos productos industriales. Es el <strong>único de los cinco que sí es tóxico por sí mismo</strong>, y su metabolito, la acetona, no es un ácido.',
      fisiopatologia: 'Deprime el sistema nervioso central con cerca del doble de potencia que el etanol. La alcohol deshidrogenasa lo convierte en acetona, que se acumula pero no acidifica. Por eso la presentación típica es <strong>brecha osmolal alta con brecha aniónica normal y cetonemia sin acidosis</strong>.',
      epidemiologia: 'Peso molecular 60,02; cada 10 mg/dL suben la osmolalidad 1,66 mOsm/kg. Concentraciones mayores de <strong>50 mg/dL</strong> son clínicamente significativas y por encima de <strong>150 mg/dL</strong> producen coma profundo. La intoxicación también ocurre por inhalación y por vía dérmica o rectal.',
      factores_riesgo: ['Alcohol para fricciones como sustituto de bebida', 'Gel para manos ingerido', 'Aplicación cutánea abundante en el niño'],
      clinica: 'Embriaguez profunda, depresión del sensorio, dolor abdominal, gastritis hemorrágica, hipotensión, pancreatitis y acidosis láctica en lo grave. No hay afectación visual ni renal propias.',
      criterios_dx: 'Brecha osmolal elevada con brecha aniónica normal y cetonas positivas sin acidosis. La acetona da reacción positiva del nitroprusiato para acetoacetato y, en concentraciones altas, <strong>eleva falsamente la creatinina</strong>.',
      laboratorio: 'Osmolalidad medida, gasometría, cetonas, concentración de isopropanol y de acetona.',
      dx_diferencial: 'Cetoacidosis alcohólica y diabética, que sí acidifican; metanol y etilenglicol, que sí dan brecha aniónica.',
      tx_medico: 'Soporte: casi siempre basta. Hemodiálisis si la concentración llega a <strong>500 mg/dL o más</strong>, o si hay hipotensión o acidosis láctica.',
      tx_farmacologico: '<strong>Los inhibidores de la alcohol deshidrogenasa están contraindicados</strong>: al bloquear la enzima se retrasa la eliminación del isopropanol, que es el que intoxica. Es la excepción exacta a la regla del tema.',
      criterios_uci: 'Coma, hipotensión o necesidad de diálisis.',
      criterios_tips: 'Pensar "alcohol tóxico, pues fomepizol" aquí hace daño. La pregunta previa siempre es cuál de los cinco.',
      criterios_trasplante: 'Valoración de salud mental si fue intencional, y revisión de qué había al alcance en casa.',
      algoritmo: ['Embriaguez con cetonas y sin acidosis', 'Brecha osmolal alta, aniónica normal', 'Soporte y líquidos', 'Nada de fomepizol ni etanol', '¿500 mg/dL, hipotensión o lactato?', 'Hemodiálisis']
    },
    {
      nombre: 'Dietilenglicol y propilenglicol', color: '#6b4a7a',
      definicion: 'Dos alcoholes que no se ingieren por error de botella sino por <strong>error de fabricación o de prescripción</strong>. El dietilenglicol aparece en brotes por jarabes y medicamentos adulterados; el propilenglicol llega por vía intravenosa, como diluyente.',
      fisiopatologia: 'El dietilenglicol se metaboliza a 2-hidroxietoxiacetato y a glicolato, con lesión renal y neuropatía. El propilenglicol da lactato D y L; el isómero D no lo detecta el método habitual de lactato, así que esa acidosis puede pasar inadvertida.',
      epidemiologia: 'Dietilenglicol: peso molecular 106,12, factor osmolal 0,9, latencia de 24 a 48 horas y hasta 48 a 72 con etanol. Propilenglicol: peso 76,09, factor 1,31. El riesgo con propilenglicol se concentra en quien recibe <strong>lorazepam en infusión de más de 10 mg por hora durante más de 48 horas</strong>.',
      factores_riesgo: ['Jarabe o medicamento con diluyente sustituido', 'Líquido de frenos o hidráulico en casa', 'Infusión prolongada de lorazepam a dosis alta', 'Hepatopatía o nefropatía previas, que agravan el propilenglicol'],
      clinica: 'Dietilenglicol: dolor abdominal, náusea, vómito, diarrea, pancreatitis aguda, alteración del estado de alerta, hepatopatía, neuropatía central y periférica que puede llegar a <strong>cuadriplejía</strong>, y lesión renal aguda a las 8 a 24 horas, que es la principal causa de muerte; las parálisis de pares craneales aparecen a los 5 días o después. Propilenglicol: muchas veces solo brecha osmolal elevada, a veces acidosis láctica y rara vez lesión renal.',
      criterios_dx: 'Dietilenglicol: brecha osmolal alta con acidosis y lesión renal en el contexto de un producto sospechoso. Propilenglicol: brecha osmolal elevada en un paciente con infusión prolongada, con o sin lactato alto.',
      laboratorio: 'Osmolalidad medida, gasometría, lactato, función renal y hepática, amilasa y lipasa. <strong>El panel de volátiles no detecta dietilenglicol</strong>.',
      dx_diferencial: 'Las otras causas de lesión renal aguda con acidosis, y en el propilenglicol, cualquier otra fuente de acidosis láctica en el paciente crítico.',
      tx_medico: 'Dietilenglicol: varios expertos recomiendan inhibir la alcohol deshidrogenasa y, como la lesión renal es frecuente, parece razonable combinar fomepizol con hemodiálisis. Propilenglicol: en la mayoría basta <strong>suspender el fármaco</strong> que lo contiene; si aparece acidosis láctica se ha recomendado hemodiálisis.',
      tx_farmacologico: 'El fomepizol no está aprobado para ninguno de los dos, aunque hay casos de dietilenglicol tratados solo con él. Para el propilenglicol no hay consenso sobre usarlo.',
      criterios_uci: 'Lesión renal, pancreatitis o compromiso neurológico en el dietilenglicol.',
      criterios_tips: 'La historia aquí no es "¿qué tomó?" sino "¿qué le dimos?" y "¿de dónde salió ese jarabe?". Son intoxicaciones de sistema de salud, no de garaje.',
      criterios_trasplante: 'Vigilancia neurológica prolongada tras el dietilenglicol, y revisión de la indicación de la infusión en el propilenglicol.',
      algoritmo: ['¿Jarabe adulterado o infusión prolongada?', 'Osmolalidad medida y función renal', 'Suspender el fármaco responsable', 'Fomepizol en el dietilenglicol', 'Hemodiálisis si hay lesión renal o acidosis', 'Seguimiento neurológico']
    },
    {
      nombre: 'La trampa de las unidades', color: '#2e5c7a',
      definicion: 'Casi todos los errores de dosis y de decisión en este tema salen de leer mal un número: miligramos por litro contra miligramos por decilitro, y milimoles contra miligramos.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'El umbral de tratamiento, 20 mg/dL, es el mismo número que <strong>200 mg/L</strong>. Un laboratorio que informa en mg/L hace parecer diez veces más grave lo que llega, y al revés.',
      factores_riesgo: ['Laboratorio que informa en mg/L', 'Guías que usan mmol/L', 'Traslado entre hospitales con formatos distintos'],
      clinica: 'No aplica.',
      criterios_dx: 'Factores de conversión a milimoles por litro: multiplicar por <strong>0,3121</strong> el metanol, por <strong>0,1611</strong> el etilenglicol, por 0,1664 el isopropanol y por 0,2171 el etanol, todos desde mg/dL. Así, 50 mg/dL de metanol son 15,6 mmol/L y 50 de etilenglicol son 8 mmol/L.',
      laboratorio: 'Verificar siempre la unidad en el informe antes de decidir. <strong>Valores por encima de 200 mg/L o de 20 mg/dL indican necesidad de tratamiento.</strong>',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Al hablar con nefrología o con el centro toxicológico, decir el número y su unidad juntos, siempre.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Los umbrales de EXTRIP para etilenglicol vienen en mmol/L: 50 mmol/L son unos 310 mg/dL, y los 4 mmol/L del punto final son unos 25 mg/dL. Mezclarlos con los 50 mg/dL del algoritmo del NEJM cambia la decisión por completo.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Leer la unidad del informe', 'Convertir a una sola unidad de trabajo', 'Comparar contra el umbral correcto', 'Decir número y unidad al consultar', 'Anotar ambas en el expediente', 'Reverificar antes de dializar']
    },
    {
      nombre: 'Secuelas: ojo, cerebro y riñón', color: '#8a3a2e',
      definicion: 'Lo que queda cuando el paciente sobrevive, y lo que hay que citar antes de que se vaya.',
      fisiopatologia: 'El formato daña el nervio óptico y los ganglios de la base; el oxalato destruye el túbulo renal. En ambos casos, el daño temprano puede ser reversible y el tardío no.',
      epidemiologia: 'El déficit visual ocurre en <strong>29 a 72 %</strong> de las intoxicaciones por metanol y a veces produce ceguera. En los brotes de Riad, 58 % de los valorados por oftalmología quedaron con secuela visual. Las secuelas neurológicas pueden aparecer <strong>días o semanas después</strong> de la exposición.',
      factores_riesgo: ['Retraso en el bloqueo de la enzima', 'Acidosis profunda al llegar', 'Coma o convulsiones', 'Hiperpotasemia', 'Lesión renal aguda establecida'],
      clinica: 'Metanol: pérdida visual persistente, y un síndrome parkinsoniano raro por necrosis del putamen. Etilenglicol: enfermedad renal crónica, y parálisis de pares craneales que puede tardar días en aparecer.',
      criterios_dx: 'No aplica.',
      laboratorio: 'Creatinina y filtrado glomerular al alta y en el seguimiento; agudeza visual y campimetría cuando hubo afectación ocular.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Citas antes del alta: oftalmología en el metanol, nefrología en el etilenglicol con lesión renal, neurología si hubo coma o convulsiones, y salud mental en toda ingesta voluntaria. Rehabilitación si quedó neuropatía.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Los sobrevivientes de lesión renal aguda por etilenglicol siguen en riesgo de deterioro renal progresivo: el seguimiento no es un trámite.',
      criterios_trasplante: 'Documentar en el resumen de alta el déficit visual medido, la función renal al egreso y el plan de citas.',
      algoritmo: ['Medir agudeza visual al alta', 'Creatinina y filtrado al egreso', 'Citar oftalmología y nefrología', 'Valoración de salud mental', 'Rehabilitación si hay neuropatía', 'Nueva cita a las semanas']
    },
    {
      nombre: 'Brotes y prevención', color: '#3f6b52',
      definicion: 'El metanol casi nunca llega de uno en uno. Llega en brotes, por bebida adulterada o por un producto de consumo mal fabricado, y eso cambia la logística del hospital.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'En Riad hubo dos brotes, de septiembre de 2020 y de mayo de 2021, con 22 pacientes vivos a su llegada y <strong>17,4 % de mortalidad</strong>. Durante la pandemia se documentó <strong>metanol no declarado en geles para manos</strong>, con riesgo por ingestión en el niño, por sustitución de bebida en el adulto y por absorción cutánea repetida cuando la piel ya está descamada o con dermatitis.',
      factores_riesgo: ['Prohibición o escasez de alcohol, que empuja a la bebida artesanal', 'Producto de consumo sin control de ingredientes', 'Trabajo con solventes sin ventilación', 'Uso repetido de gel adulterado sobre piel lesionada'],
      clinica: 'Varios pacientes con el mismo cuadro en pocas horas, o un paciente aislado con una historia que menciona una fiesta, un producto o un lote.',
      criterios_dx: 'Ante dos casos de acidosis con brecha elevada sin explicación en la misma guardia, se piensa en brote y se avisa.',
      laboratorio: 'Los mismos de siempre, más la conservación de muestras y del producto sospechoso para la autoridad sanitaria.',
      dx_diferencial: 'Intoxicación alimentaria, brote infeccioso, exposición laboral a otro tóxico.',
      tx_medico: '<strong>La diálisis se vuelve el recurso escaso</strong>: EXTRIP señala que no se sabe cómo priorizar indicaciones individuales cuando la necesidad supera los recursos de una epidemia. Conviene decidir pronto el orden y pedir ayuda a otros centros.',
      tx_farmacologico: 'El fomepizol permite tratar a más pacientes sin dializarlos a todos, y mantenerlos fuera de la unidad de cuidados intensivos.',
      criterios_uci: 'Los de siempre, con el límite de las camas disponibles.',
      criterios_tips: 'La prevención eficaz es regulatoria: vigilancia de productos, redes de toxicovigilancia y detección temprana del lote. El hospital no la hace solo, pero sí da el aviso que la inicia.',
      criterios_trasplante: 'Notificar a la autoridad sanitaria y al centro toxicológico. Conservar el envase.',
      algoritmo: ['Dos casos parecidos en la misma guardia', 'Avisar a epidemiología y al centro toxicológico', 'Conservar producto y muestras', 'Priorizar diálisis y pedir apoyo', 'Fomepizol para ampliar la capacidad', 'Educación sobre el producto implicado']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas cada vez que se entra al cuarto: ¿cómo ve?, ¿cómo está el pH?, ¿la enzima sigue bloqueada?',
    parametros: [
      'Agudeza visual, aunque el paciente no se queje',
      'pH, bicarbonato y brecha aniónica cada 2 a 4 horas mientras haya acidosis',
      'Brecha osmolal, para seguir la carga de alcohol que falta por eliminar',
      'Hora de la próxima dosis de fomepizol, y si entra diálisis en medio',
      'Etanolemia cada 1 a 2 horas y glucosa capilar si se usa etanol',
      'Diuresis, creatinina y potasio',
      'Calcio ionizado y QT en el etilenglicol',
      'Estado de alerta y fuerza, por la neuropatía tardía'
    ],
    criterios_uci_general: 'Coma, convulsión, pH menor de 7,15, déficit visual, inestabilidad hemodinámica, lesión renal aguda o tratamiento con etanol.',
    criterios_tips_general: 'Para el alta: pH normal sin bicarbonato, concentración del alcohol por debajo de 20 mg/dL o brechas normales en dos muestras, sin déficit visual nuevo, función renal estable y valoración de salud mental hecha cuando la ingesta fue voluntaria.',
    criterios_trasplante_general: 'Centro toxicológico desde el principio. Nefrología si hubo lesión renal, oftalmología en todo metanol, neurología tras coma o convulsión, y notificación sanitaria si se sospecha un producto adulterado.',
    prevencion: '<strong>En casa</strong>: el anticongelante y el limpiaparabrisas viven en su envase original, cerrados y fuera del alcance de niños, nunca en botellas de refresco. Tras un intento suicida se retiran del domicilio. <strong>Con los productos de consumo</strong>: desconfiar del gel para manos sin etiqueta clara o de procedencia dudosa, sobre todo si la piel está descamada, porque la absorción cutánea repetida también intoxica. <strong>En el trabajo</strong>: ventilación y protección respiratoria con solventes. <strong>En el sistema</strong>: toxicovigilancia y retiro del lote, que es lo único que detiene un brote; el hospital aporta el aviso temprano y la conservación del envase.'
  }
};

export const compCites = {
  'El veneno es el metabolito': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1, 9], clinica: [1], criterios_dx: [1, 5], laboratorio: [1], dx_diferencial: [5], tx_medico: [1, 2], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [2] },
  'Metanol: el nervio óptico': { definicion: [1], fisiopatologia: [2], epidemiologia: [1, 2, 6], factores_riesgo: [1, 9], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [5], tx_medico: [1], tx_farmacologico: [1, 2], criterios_uci: [4], criterios_tips: [2], criterios_trasplante: [1] },
  'Etilenglicol: el riñón': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 3], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 3], laboratorio: [1, 11], dx_diferencial: [5], tx_medico: [1, 7], tx_farmacologico: [1], criterios_uci: [3], criterios_tips: [1], criterios_trasplante: [11] },
  'La brecha osmolal': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1, 5], dx_diferencial: [1], tx_medico: [2], criterios_tips: [5] },
  'La brecha aniónica': { definicion: [1, 3], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [1], clinica: [2], criterios_dx: [3, 4], laboratorio: [1, 5], dx_diferencial: [5], tx_medico: [2], criterios_uci: [4], criterios_tips: [1], criterios_trasplante: [3] },
  'Cuando las dos brechas son normales': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 10], factores_riesgo: [1, 10], clinica: [10], criterios_dx: [1], laboratorio: [2], dx_diferencial: [10], tx_medico: [5], tx_farmacologico: [7], criterios_tips: [1] },
  'Fomepizol': { definicion: [1, 7], fisiopatologia: [1, 7], epidemiologia: [1, 8], factores_riesgo: [7], criterios_dx: [1, 2], laboratorio: [7], tx_medico: [1, 7], tx_farmacologico: [1, 2, 7], criterios_tips: [7], criterios_trasplante: [1] },
  'Etanol cuando no hay fomepizol': { definicion: [1, 2], fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [1, 2], tx_farmacologico: [2], criterios_uci: [1], criterios_tips: [2], criterios_trasplante: [2] },
  'Bicarbonato y cofactores': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [1] },
  'Hemodiálisis: cuándo y hasta cuándo': { definicion: [1, 3], fisiopatologia: [1], epidemiologia: [3, 6], factores_riesgo: [2, 4], criterios_dx: [1, 3, 4], laboratorio: [3], tx_medico: [1, 4], tx_farmacologico: [1, 2], criterios_uci: [4], criterios_tips: [1, 2, 3], criterios_trasplante: [11] },
  'Las primeras dos horas, en orden': { definicion: [1], epidemiologia: [1], factores_riesgo: [1, 5], clinica: [6], criterios_dx: [1], laboratorio: [1, 2], dx_diferencial: [5], tx_medico: [1, 2], tx_farmacologico: [1], criterios_uci: [4], criterios_tips: [1], criterios_trasplante: [2] },
  'Isopropanol: el que no lleva antídoto': { definicion: [1], fisiopatologia: [1, 5], epidemiologia: [1], factores_riesgo: [1], clinica: [1, 5], criterios_dx: [1, 5], laboratorio: [1], dx_diferencial: [5], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [5], criterios_trasplante: [2] },
  'Dietilenglicol y propilenglicol': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'La trampa de las unidades': { definicion: [1], epidemiologia: [1], factores_riesgo: [3, 4], criterios_dx: [1], laboratorio: [1], tx_medico: [4], criterios_tips: [1, 3] },
  'Secuelas: ojo, cerebro y riñón': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1, 6], factores_riesgo: [6, 11], clinica: [1], laboratorio: [11], tx_medico: [6, 11], criterios_tips: [11], criterios_trasplante: [11] },
  'Brotes y prevención': { definicion: [2, 6], epidemiologia: [6, 9], factores_riesgo: [2, 9], clinica: [6], criterios_dx: [6], laboratorio: [9], dx_diferencial: [5], tx_medico: [4], tx_farmacologico: [7], criterios_tips: [9], criterios_trasplante: [9] }
};

export const estigmasTitulo = 'Pistas en la cabecera';
export const estigmas = [
  { s: 'Visión "como en una tormenta de nieve"', p: 'Metanol', desc: 'Indica diálisis por sí sola.' },
  { s: 'Disco óptico hiperémico de bordes borrosos', p: 'Pseudopapilitis del metanol', desc: 'Fondo de ojo en toda sospecha.' },
  { s: 'Cristales de oxalato de calcio en orina', p: 'Etilenglicol', desc: 'Dihidrato temprano, monohidrato tardío.' },
  { s: 'Lactato alto en el gasómetro y normal en el central', p: 'Interferencia del glicolato', desc: 'La "brecha de lactato".' },
  { s: 'Cetonas positivas sin acidosis', p: 'Isopropanol', desc: 'No lleva bloqueador de la ADH.' },
  { s: 'Embriaguez sin olor a alcohol', p: 'Metanol o etilenglicol', desc: 'El etanol coingerido retrasa todo.' },
  { s: 'Tetania y QT largo', p: 'Hipocalcemia por oxalato', desc: 'Calcio solo si hay síntomas.' },
  { s: 'Necrosis bilateral del putamen en la tomografía', p: 'Metanol tardío', desc: 'Mal pronóstico neurológico.' },
  { s: 'Brecha osmolal alta con aniónica normal', p: 'Llegada temprana', desc: 'El mejor momento para bloquear.' },
  { s: 'Brecha osmolal normal con aniónica alta', p: 'Llegada tardía', desc: 'El alcohol ya se volvió ácido.' }
];

export const escalaRefs = {
  'Brecha osmolal y estimación del alcohol': [1],
  'Brecha aniónica corregida': [1, 3],
  'Fomepizol por peso': [1, 2],
  'Etanol como antídoto': [2],
  'Indicación de hemodiálisis': [1, 3, 4]
};
export const escalaCalc = {
  'Brecha osmolal y estimación del alcohol': 'brechaOsmolal',
  'Brecha aniónica corregida': 'brechaAnionica',
  'Fomepizol por peso': 'fomepizolDosis',
  'Etanol como antídoto': 'etanolAntidoto',
  'Indicación de hemodiálisis': 'indicacionDialisis'
};

export const compGroups = [
  { title: 'El veneno es el metabolito', items: ['El veneno es el metabolito', 'Metanol: el nervio óptico', 'Etilenglicol: el riñón'] },
  { title: 'Las dos brechas', items: ['La brecha osmolal', 'La brecha aniónica', 'Cuando las dos brechas son normales', 'La trampa de las unidades'] },
  { title: 'Bloquear, tamponar, dializar', items: ['Fomepizol', 'Etanol cuando no hay fomepizol', 'Bicarbonato y cofactores', 'Hemodiálisis: cuándo y hasta cuándo', 'Las primeras dos horas, en orden'] },
  { title: 'Los otros alcoholes', items: ['Isopropanol: el que no lleva antídoto', 'Dietilenglicol y propilenglicol'] },
  { title: 'Después', items: ['Secuelas: ojo, cerebro y riñón', 'Brotes y prevención'] }
];

export const complicacionesIntro = 'Dieciséis fichas: los tres alcoholes que matan por su ácido, las dos brechas y sus trampas, los tres pilares del tratamiento, los alcoholes que se comportan distinto y lo que queda después.';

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

export const diagnosticoIntro = 'El diagnóstico se hace con dos brechas y un reloj. La concentración del alcohol confirma, pero llega tarde o no llega: nunca se espera para tratar.';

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
  root: { title: 'Sospecha de alcohol tóxico', color: '#2f6b6b', target: 'definicion' },
  branches: [
    { title: 'Acidosis con brecha alta', sub: 'Metanol o etilenglicol', color: '#8a3a2e', target: 'diagnostico', leaves: [
      { title: 'Bloquear la ADH', sub: 'Fomepizol 15 mg/kg', color: '#2f6b6b', target: 'complicaciones' },
      { title: '¿Diálisis?', sub: 'pH, visión, riñón', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'Cetonas sin acidosis', sub: 'Brecha osmolal sola', color: '#5a7a6a', target: 'complicaciones', leaves: [
      { title: 'Isopropanol', sub: 'Soporte, sin antídoto', color: '#5a7a6a', target: 'complicaciones' },
      { title: 'Propilenglicol', sub: 'Suspender la infusión', color: '#6b4a7a', target: 'complicaciones' }
    ] },
    { title: 'Brechas no concluyentes', sub: 'Historia dudosa', color: '#8a6a2e', target: 'diagnostico', leaves: [
      { title: 'Vigilar 12 horas', sub: 'Química cada 2 a 4', color: '#8a6a2e', target: 'diagnostico' },
      { title: 'Carga de antídoto', sub: 'Si la sospecha es fuerte', color: '#2f6b6b', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 2, 5], no_invasivos: [2, 4], imagen: [2, 6] };
export const clasificacionCite = [1, 3, 4];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = ['metabolismo-alcoholes'];
export const figurasClasificacion = ['tabla-umbrales'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const TEAL = '#2f6b6b', ROJO = '#8c2e3a', AZUL = '#2e5c7a', AMBAR = '#8a6a2e', MORADO = '#5a4a7a', VERDE = '#3f6b52', LADRILLO = '#8a3a2e';

const via = (y, alcohol, aldehido, acido, dano, color) => `
  <rect x="6" y="${y}" width="468" height="46" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.5"/>
  <rect x="6" y="${y}" width="7" height="46" rx="3.5" fill="${color}"/>
  <text x="22" y="${y + 20}" font-size="13.5" font-weight="700" fill="var(--ink)">${alcohol}</text>
  <text x="22" y="${y + 37}" font-size="12" fill="var(--ink-dim)">${aldehido}</text>
  <text x="196" y="${y + 20}" font-size="13.5" font-weight="700" fill="${color}">${acido}</text>
  <text x="196" y="${y + 37}" font-size="12" fill="var(--ink-dim)">${dano}</text>`;

const umbral = (y, toxico, antidoto, dialisis, color) => `
  <rect x="6" y="${y}" width="468" height="44" rx="6" fill="var(--panel)" stroke="${color}" stroke-width="1.4"/>
  <rect x="6" y="${y}" width="7" height="44" rx="3.5" fill="${color}"/>
  <text x="22" y="${y + 19}" font-size="13" font-weight="700" fill="var(--ink)">${toxico}</text>
  <text x="22" y="${y + 35}" font-size="11.5" fill="var(--ink-dim)">Antídoto: ${antidoto}</text>
  <text x="250" y="${y + 19}" font-size="11.5" fill="var(--ink-dim)">Hemodiálisis</text>
  <text x="250" y="${y + 35}" font-size="12.5" font-weight="700" fill="${color}">${dialisis}</text>`;

const paso = (y, n, titulo, detalle, color) => `
  <circle cx="30" cy="${y + 20}" r="15" fill="${color}"/>
  <text x="30" y="${y + 25}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${n}</text>
  <text x="56" y="${y + 17}" font-size="13.5" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="56" y="${y + 34}" font-size="12" fill="var(--ink-dim)">${detalle}</text>`;

export const figuras = {
  'metabolismo-alcoholes': {
    titulo: 'El alcohol embriaga, el ácido mata',
    fuente: 'Kraut y Mullins, N Engl J Med 2018; Alrashed y cols., Toxics 2024.',
    html: `<svg viewBox="0 0 480 300" width="100%" role="img" aria-label="Vías metabólicas de los cinco alcoholes tóxicos y el ácido que produce cada uno">
      <text x="22" y="18" font-size="12.5" font-weight="700" fill="var(--ink-dim)">ALCOHOL Y SU ALDEHÍDO</text>
      <text x="196" y="18" font-size="12.5" font-weight="700" fill="var(--ink-dim)">ÁCIDO Y SU DAÑO</text>
      ${via(26, 'Metanol', 'Formaldehído', 'Ácido fórmico', 'Retina y ganglios de la base', LADRILLO)}
      ${via(78, 'Etilenglicol', 'Glicoaldehído', 'Glicolato y oxalato', 'Acidosis y túbulo renal', MORADO)}
      ${via(130, 'Dietilenglicol', '2-hidroxietoxiacetaldehído', '2-hidroxietoxiacetato', 'Riñón y nervio periférico', '#6b4a7a')}
      ${via(182, 'Propilenglicol', 'Lactaldehído', 'Lactato D y L', 'Acidosis láctica', AMBAR)}
      ${via(234, 'Isopropanol', 'Acetona', 'No produce ácido', 'Deprime el sensorio por sí mismo', '#5a7a6a')}
      <rect x="6" y="286" width="468" height="0.1" fill="none"/>
      <text x="240" y="296" text-anchor="middle" font-size="12" fill="var(--ink-dim)">La alcohol deshidrogenasa da el primer paso: ahí actúan el fomepizol y el etanol.</text>
    </svg>`
  },
  'tijera-brechas': {
    titulo: 'Las dos brechas se cruzan con el reloj',
    fuente: 'Kraut y Mullins, N Engl J Med 2018.',
    html: `<svg viewBox="0 0 480 250" width="100%" role="img" aria-label="La brecha osmolal baja mientras la brecha aniónica sube con las horas">
      <line x1="56" y1="196" x2="456" y2="196" stroke="var(--line)" stroke-width="1.5"/>
      <line x1="56" y1="30" x2="56" y2="196" stroke="var(--line)" stroke-width="1.5"/>
      <text x="56" y="216" font-size="12" fill="var(--ink-dim)">0 h</text>
      <text x="246" y="216" text-anchor="middle" font-size="12" fill="var(--ink-dim)">12 h</text>
      <text x="456" y="216" text-anchor="end" font-size="12" fill="var(--ink-dim)">24 h o más</text>
      <polyline points="56,46 136,66 216,104 296,142 376,170 456,182" fill="none" stroke="${AZUL}" stroke-width="3"/>
      <polyline points="56,184 136,170 216,138 296,98 376,62 456,46" fill="none" stroke="${ROJO}" stroke-width="3"/>
      <rect x="150" y="34" width="14" height="10" fill="${AZUL}"/>
      <text x="170" y="43" font-size="12.5" font-weight="700" fill="var(--ink)">Brecha osmolal: el alcohol intacto</text>
      <rect x="150" y="54" width="14" height="10" fill="${ROJO}"/>
      <text x="170" y="63" font-size="12.5" font-weight="700" fill="var(--ink)">Brecha aniónica: el ácido formado</text>
      <line x1="256" y1="30" x2="256" y2="196" stroke="var(--ink-dim)" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="262" y="124" font-size="11.5" fill="var(--ink-dim)">aquí las dos</text>
      <text x="262" y="138" font-size="11.5" fill="var(--ink-dim)">pueden verse normales</text>
      <text x="240" y="238" text-anchor="middle" font-size="12" fill="var(--ink-dim)">El etanol coingerido estira toda la curva hacia la derecha, hasta 72 a 96 horas.</text>
    </svg>`
  },
  'tabla-umbrales': {
    titulo: 'Cuándo bloquear y cuándo dializar',
    fuente: 'Kraut y Mullins, N Engl J Med 2018; EXTRIP metanol 2015 y etilenglicol 2023.',
    html: `<svg viewBox="0 0 480 268" width="100%" role="img" aria-label="Umbrales de antídoto y de hemodiálisis por alcohol">
      ${umbral(10, 'Metanol', 'desde 20 mg/dL', 'pH menor de 7,3 o más de 50 mg/dL', LADRILLO)}
      ${umbral(60, 'Etilenglicol', 'desde 20 mg/dL', 'más de 50 mg/dL sin antídoto', MORADO)}
      ${umbral(110, 'Isopropanol', 'no lleva antídoto', '500 mg/dL o más, o hipotensión', '#5a7a6a')}
      ${umbral(160, 'Dietilenglicol', 'razonable usarlo', 'con lesión renal, que es frecuente', '#6b4a7a')}
      <rect x="6" y="210" width="468" height="50" rx="6" fill="var(--panel)" stroke="${VERDE}" stroke-width="1.4"/>
      <text x="22" y="230" font-size="12.5" font-weight="700" fill="var(--ink)">Además dializan, por sí solos:</text>
      <text x="22" y="250" font-size="12" fill="var(--ink-dim)">déficit visual nuevo, coma, convulsiones, lesión renal aguda, acidosis que no corrige.</text>
    </svg>`
  },
  'reloj-primeras-horas': {
    titulo: 'El orden de las primeras dos horas',
    fuente: 'Kraut y Mullins, N Engl J Med 2018; Alrashed y cols., Toxics 2024.',
    html: `<svg viewBox="0 0 480 270" width="100%" role="img" aria-label="Seis pasos en orden desde la llegada del paciente">
      ${paso(6, '1', 'Vía aérea y gasometría', 'Intubar al hiperventilado con acidosis grave', AZUL)}
      ${paso(50, '2', 'Paquete de laboratorio', 'Química, etanol, osmolalidad medida, orina', AZUL)}
      ${paso(94, '3', 'Bloquear la enzima', 'Fomepizol 15 mg/kg, sin esperar el nivel', TEAL)}
      ${paso(138, '4', 'Bicarbonato si hay acidemia', 'Meta: pH mayor de 7,35', VERDE)}
      ${paso(182, '5', 'Decidir hemodiálisis', 'pH, concentración, visión, riñón', ROJO)}
      ${paso(226, '6', 'Cofactores', 'Folínico en metanol; tiamina y piridoxina en etilenglicol', AMBAR)}
    </svg>`
  }
};
