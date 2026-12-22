// topics/vacunacion-adulto/content.js: Vacunación del Adulto.
// Cubre dos ítems del temario con el mismo tema: "Vacunación y medicina preventiva del adulto"
// (bloque XIV, Ambulatoria, cluster "Prevención y cribado") y "Vacunación en el adulto" (bloque X,
// Infectología, cluster "Principios generales").
//
// Estructura: tema-monografía de VACUNAS, no de enfermedad, como Espirometría. `modalLabels`
// reetiqueta los campos genéricos del motor ("Qué previene", "A quién se indica por edad",
// "Esquema, dosis e intervalos"...). Las fichas van en tres grupos de `compGroups`:
//   1. Las que tocan por edad (7): influenza, Td/Tdap, neumococo, zóster, VSR, COVID-19, hepatitis B.
//   2. Las de rescate o por indicación (5): triple viral y varicela, VPH, hepatitis A, meningococo
//      y Hib, poliomielitis y mpox.
//   3. Situaciones que cambian el esquema (4): embarazo, inmunodepresión, personal de salud, y
//      contraindicaciones, precauciones e intervalos. Estas cuatro reetiquetan sus campos por ficha.
//
// Fuente (6 dic 2026). [1] es el esquema de los CDC/ACIP 2025, revisado el 2 jul 2025 y enmendado
// el 27 abr 2026 (VSR de 50 a 59 años). Es de dominio público y está en
// Bibliografia/VII. Enfermedades Infecciosas/Principios generales/. Todo lo que el tema afirma sobre
// a quién, cuántas dosis, intervalos, contraindicaciones y precauciones se leyó en ese PDF; la
// página va junto a cada ficha en compCites. [2] (Sudarshan 2025, tétanos) se usa solo para dos
// frases: la protección de la serie primaria y la inmunoglobulina antitetánica, que el esquema no
// trata. Lo que la recomendación cambia cada temporada (COVID-19, la fórmula de la influenza) se
// enseña por su estructura y se dice que cambia.
//
// Límite declarado en la definición: es el esquema de EUA. Los productos, las temporadas (VSR) y
// algunos criterios de inmunidad (nacer en EUA antes de 1980) son propios de ese país.
//
// Sin em dash (ver [[feedback-no-em-dash]]). Tildes en todo el texto visible; claves sin tilde.

export const meta = {
  id: 'vacunacion-adulto',
  titulo: 'Vacunación del Adulto',
  subtitulo: 'Medicina Preventiva · Medicina Interna',
  accent: '#5a4f8c',
  accentDim: '#a9a1cf'
};

// Mismo marcado que citeHTML() de engine/study-view.js, para citar dentro de los textos con HTML.
// Índices 1-based comprobados a mano contra `bibliografia`: el motor no valida estas citas.
function cite(...nums) {
  return '<sup class="cite">' + nums.map(n => '<a class="cite-link" onclick="highlightBib(' + n + ')">' + n + '</a>').join(',') + '</sup>';
}

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 (los cuatro pasos; 19 años o más). Sin definicionCite a propósito: las citas ya van dentro del texto.
export const bibliografia = [
  // 1. Bibliografia/ (repo), 15 p. Tabla 1 por edad (p. 2), tabla 2 por condición (p. 3), notas
  //    por vacuna (p. 4-12), apéndice de contraindicaciones y precauciones (p. 13-14), adenda (p. 15).
  'Centers for Disease Control and Prevention, Advisory Committee on Immunization Practices. Recommended adult immunization schedule for ages 19 years or older, United States, 2025. Revised 07/02/2025; amended April 27, 2026. Atlanta: CDC; 2025.',
  // 2. Bibliografia/ (repo), manuscrito aceptado, CC BY. Serie primaria (p. 5) e inmunoglobulina
  //    antitetánica (p. 11 del manuscrito).
  'Sudarshan R, Sayo AR, Renner DR, de Saram S, Godbole G, Warrell C, et al. Tetanus: recognition and management. Lancet Infect Dis. 2025. doi:10.1016/S1473-3099(25)00292-0'
];

export const definicionText = `<p style="margin:0 0 14px;">La <strong>vacunación del adulto</strong> sigue un esquema propio, distinto del infantil. El de los CDC para personas de 19 años o más se lee en cuatro pasos: lo que toca <strong>por edad</strong> (tabla 1), lo que añade <strong>cada condición médica</strong> (tabla 2), las <strong>notas</strong> de cada vacuna (tipo, dosis, intervalos y situaciones especiales) y las <strong>contraindicaciones y precauciones</strong> (apéndice).${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Dos reglas atraviesan todo el esquema.</strong> Si el historial está incompleto o se desconoce, se aplican las vacunas recomendadas. Y una serie con intervalos largos entre dosis no se reinicia ni se le añaden dosis: se completa.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Límite de este tema.</strong> Sigue el esquema de Estados Unidos de 2025, enmendado en abril de 2026. Cada país publica el suyo, y los productos disponibles, la temporada del virus sincitial respiratorio y algunos criterios (como haber nacido en EUA antes de 1980 para la varicela) son propios de ese país. Lo que sí viaja son los principios: la evidencia de inmunidad, los intervalos mínimos, las vacunas vivas en el inmunodeprimido y la diferencia entre contraindicación y precaución. La recomendación de COVID-19 y la fórmula de la influenza cambian cada temporada: el tema enseña su estructura, no la cifra del año.${cite(1)}</p>
<p style="margin:0;">Las fichas van en tres grupos: las vacunas que tocan por edad, las de rescate o por indicación, y las situaciones que cambian el esquema (embarazo, inmunodepresión, personal de salud, y contraindicaciones e intervalos).</p>`;

/* ---------------- Contenido ---------------- */
export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que toca por edad (tabla 1)',
      tituloB: 'Lo que añade la condición (tabla 2)',
      compensada: `Influenza, una dosis cada año. Una Tdap y después Td o Tdap cada 10 años. Virus del papiloma humano hasta los 26 años (de 27 a 45, por decisión compartida). Hepatitis B de 19 a 59 años; desde los 60, con factores de riesgo o si la pide. Desde los 50, zóster recombinante (2 dosis) y neumococo. Virus sincitial respiratorio a los 75 o más (de 50 a 74, solo con riesgo aumentado). Triple viral y varicela si falta evidencia de inmunidad. COVID-19 según la recomendación de la temporada.${cite(1)}`,
      descompensada: `La tabla 2 cruza cada vacuna con once columnas de condiciones: embarazo, inmunodepresión, VIH por CD4 (menos de 15% o de 200/mm³, frente a 15% o más y 200 o más), hombres que tienen sexo con hombres, asplenia o deficiencia del complemento, cardiopatía o neumopatía, insuficiencia renal o diálisis, hepatopatía crónica o alcoholismo, diabetes y personal de salud. Las condiciones no se excluyen entre sí: con varias, se revisan todas las columnas. Cada casilla dice una de siete cosas (ver Reglas y calculadoras).${cite(1)}`
    },
    laboratorio: [
      { prueba: 'CD4 (cifra y porcentaje)', utilidad: 'En el VIH decide las vacunas vivas. Con 15% o más y 200/mm³ o más (durante al menos 6 meses para la triple viral), triple viral en 2 dosis y varicela a considerar; por debajo de cualquiera de los dos, ambas contraindicadas. La zóster recombinante se aplica con cualquier cifra.' },
      { prueba: 'Serología de sarampión, rubéola, parotiditis y varicela', utilidad: 'La evidencia de laboratorio de inmunidad o de enfermedad cuenta como evidencia de inmunidad. El diagnóstico clínico de sarampión, rubéola o parotiditis sin confirmación de laboratorio no cuenta.' },
      { prueba: 'Serología de varicela antes del zóster', utilidad: 'No hace falta para vacunar contra zóster. Pero si ya hay una que muestra susceptibilidad, se sigue primero la recomendación de la vacuna de varicela.' },
      { prueba: 'ALT y AST', utilidad: 'Por encima de 2 veces el límite superior cuentan como hepatopatía crónica, un factor de riesgo para hepatitis A y para hepatitis B (a partir de los 60 años, con él se debe aplicar la de hepatitis B).' },
      { prueba: 'Prueba de embarazo', utilidad: 'No hace falta antes de la vacuna del VPH; si se aplicó sin saber del embarazo, no se hace nada.' },
      { prueba: 'Prueba de tuberculina o IGRA', utilidad: 'Necesitar una es una precaución para la triple viral.' }
    ],
    no_invasivos: [],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'Las reglas que valen para todas las vacunas (qué significa cada casilla, cuándo cuenta una dosis, contraindicación frente a precaución, las vivas) y las tres decisiones que más se equivocan en la consulta: el neumococo, el tétanos en la herida y el virus sincitial respiratorio. Cuatro tienen calculadora.',
    escalas: [
      { nombre: 'Las siete casillas de la tabla 2', componentes: 'Color de la casilla al cruzar una vacuna con una condición médica o indicación.', formula: 'Amarillo: recomendada para todo adulto sin documentación de vacuna o sin evidencia de inmunidad. Morado: no para todos, sí para algunos por edad o por riesgo de enfermedad o de desenlace grave. Azul claro: por decisión clínica compartida. Café: recomendada para todos, y la condición puede exigir dosis adicionales. Naranja: precaución, puede indicarse si el beneficio supera el riesgo. Rojo: contraindicada o no recomendada (con asterisco, vacunar después del embarazo si está indicada). Gris: sin guía o no aplica.', interpretacion: 'Se usa siempre junto con la tabla 1 y las notas. Con varias condiciones, se revisan todas las columnas.' },
      { nombre: 'Neumococo: qué falta según lo recibido', componentes: 'Edad, condición de riesgo y vacunas previas: PCV7, PCV13, PCV15, PCV20, PCV21 o PPSV23, y la edad a la que se aplicó la PPSV23.', formula: 'Nada previo, desconocido o solo PCV7: PCV20 o PCV21; o PCV15 y PPSV23 al año (8 semanas en inmunodepresión, implante coclear o fístula de LCR). Solo PCV13: PCV20 o PCV21 al año. Solo PPSV23: PCV15, PCV20 o PCV21 al año. PCV13 y PPSV23: PCV20 o PCV21 a los 5 años de la última dosis (desde los 50; de 19 a 49, solo con inmunodepresión, implante o fístula).', interpretacion: 'Tras PCV20 o PCV21 ya no hace falta ninguna dosis. Si la PPSV23 fue a los 65 o más, la nueva conjugada es por decisión compartida.' },
      { nombre: 'Tétanos en el manejo de heridas', componentes: 'Número de dosis documentadas con toxoide tetánico, años desde la última, tipo de herida, Tdap previa y embarazo.', formula: 'Con 3 dosis o más: herida limpia y menor, dosis si pasaron más de 10 años; cualquier otra herida, si pasaron más de 5. Con menos de 3 o desconocido: completar la serie primaria.', interpretacion: 'Tdap de preferencia si nunca recibió Tdap o no se sabe; en la embarazada, siempre Tdap.' },
      { nombre: 'Virus sincitial respiratorio: a quién y cuándo', componentes: 'Edad, factores de riesgo de enfermedad grave, vacuna previa y, en el embarazo, semanas de gestación y mes.', formula: '75 años o más: 1 dosis. De 50 a 74 con riesgo aumentado: 1 dosis. Embarazo de 32 semanas 0 días a 36 semanas 6 días, de septiembre a enero: 1 dosis de Abrysvo. Ya vacunado: ninguna más.', interpretacion: 'Dosis única: hoy no hay datos que digan si hacen falta más. El paciente puede autodeclarar el factor de riesgo.' },
      { nombre: 'Validez de una dosis: intervalos y edades mínimas', componentes: 'Días reales entre dosis frente al intervalo mínimo (o edad real frente a la mínima).', formula: '4 semanas = 28 días; 4 meses o más se cuentan por meses calendario. Hasta 4 días antes del mínimo: válida. 5 días o más antes: no cuenta y se repite, separada de la dosis inválida por el intervalo mínimo.', interpretacion: 'Un intervalo largo nunca invalida: la serie no se reinicia.' },
      { nombre: 'Evidencia de inmunidad a sarampión, rubéola, parotiditis y varicela', componentes: 'Fecha de nacimiento, documentación de vacuna, laboratorio y antecedente de enfermedad.', formula: 'Triple viral: nacido antes de 1957 (salvo personal de salud), vacuna documentada, o laboratorio de inmunidad o de enfermedad. Varicela: nacido en EUA antes de 1980 (salvo embarazada y personal de salud), 2 dosis documentadas con 4 semanas o más, antecedente de varicela o zóster diagnosticado o verificado por un profesional, o laboratorio.', interpretacion: 'El diagnóstico clínico de sarampión sin laboratorio no cuenta; el de varicela verificado por un profesional, sí.' },
      { nombre: 'Contraindicación frente a precaución', componentes: 'Las dos columnas del apéndice del esquema.', formula: 'Contraindicación: la vacuna no se aplica. Precaución: en general se difiere, pero puede indicarse si el beneficio de la protección supera el riesgo de una reacción adversa.', interpretacion: 'Anafilaxia a una dosis previa o a un componente: contraindicación para todas. Enfermedad aguda moderada o grave, con o sin fiebre: precaución para todas.' },
      { nombre: 'Vacunas vivas: cuándo no', componentes: 'Triple viral, varicela y la atenuada de influenza (LAIV3) frente a embarazo, inmunodepresión y CD4.', formula: 'Contraindicadas en el embarazo y en la inmunodepresión grave (tumores hematológicos y sólidos, quimioterapia, inmunodeficiencia congénita, inmunosupresión prolongada, VIH con CD4 menor de 15% o de 200/mm³). LAIV3 además en cualquier inmunodepresión, asplenia, implante coclear y fístula de LCR.', interpretacion: 'En el VIH con 15% o más y 200 o más, la triple viral sí (2 dosis) y la varicela puede considerarse.' }
    ]
  },
  complicaciones: [
    /* ======================= Las que tocan por edad ======================= */
    {
      nombre: 'Influenza', color: '#2c5f7c',
      definicion: 'Previene la influenza estacional, con una dosis cada año. Todas las vacunas del esquema 2025 son trivalentes.',
      fisiopatologia: 'Inactivadas cultivadas en huevo (IIV3, entre ellas la de dosis alta HD-IIV3 y la adyuvada aIIV3), inactivada de cultivo celular (ccIIV3), recombinante (RIV3) y una de virus vivo atenuado intranasal (LAIV3). Solo esta última es de virus vivo, y tiene contraindicaciones que las demás no tienen.',
      epidemiologia: 'Todo adulto de 19 años o más, una dosis cada año de cualquier vacuna apropiada para su edad y su estado de salud. A partir de los 65 se prefiere cualquiera de tres: dosis alta (HD-IIV3), recombinante (RIV3) o adyuvada (aIIV3); si no hay ninguna, se aplica cualquier otra apropiada para la edad. La atenuada (LAIV3) solo de 19 a 49 años.',
      clinica: 'Trasplante de órgano sólido de 19 a 64 años con inmunosupresores: la dosis alta y la adyuvada son opciones aceptables, sin preferencia sobre las otras IIV3 o RIV3. Contactos cercanos (cuidadores, personal de salud) de inmunodeprimidos graves que requieren ambiente protegido: no deben recibir la atenuada; si la recibieron, evitan atenderlos durante 7 días. Alergia al huevo: puede recibir cualquier vacuna de influenza, con huevo o sin él, apropiada para su edad y estado de salud.',
      criterios_dx: 'Haber recibido la dosis de la temporada en curso. La de una temporada previa no cuenta: la recomendación es anual y cada temporada tiene la suya (la 2024-25 y la 2025-26 se publicaron por separado).',
      dx_diferencial: 'La inactivada en huevo y la atenuada se contraindican por anafilaxia tras una dosis previa de cualquier vacuna de influenza, o a un componente que no sea el huevo. La de cultivo celular y la recombinante solo se contraindican por anafilaxia a su propio tipo o a sus componentes; la anafilaxia previa a otro tipo pasa a ser precaución, y se aplican en un sitio con personal capaz de reconocer y tratar una reacción grave. Precaución para todas: Guillain-Barré en las 6 semanas siguientes a una vacuna de influenza, y enfermedad aguda moderada o grave. La atenuada está además contraindicada en asplenia, inmunodepresión de cualquier causa (incluido el VIH), contactos de inmunodeprimidos graves en ambiente protegido, embarazo, implante coclear, fístula de líquido cefalorraquídeo y uso reciente de antivirales (oseltamivir o zanamivir en 48 horas, peramivir en 5 días, baloxavir en 17 días); y es precaución en el asma desde los 5 años y en las enfermedades crónicas que predisponen a influenza complicada.',
      tx_farmacologico: 'Una dosis cada temporada. De 19 a 64 años, cualquier vacuna apropiada para la edad: inactivada, recombinante o, de 19 a 49 años y sin contraindicación, atenuada. Desde los 65, de preferencia HD-IIV3, RIV3 o aIIV3.',
      seguimiento_ambulatorio: 'Cada temporada, con la recomendación de esa temporada.',
      pronostico: 'Negarla por alergia al huevo, que ya no es motivo. Aplicar la atenuada a un mayor de 49 años, a una embarazada o a un inmunodeprimido. Dejar sin vacuna a un mayor de 65 porque no hay la preferida: se aplica otra.',
      algoritmo: [
        '¿Tiene la dosis de esta temporada? Si no, se aplica hoy.',
        '¿65 años o más? Dosis alta, recombinante o adyuvada; si no hay, cualquier otra apropiada.',
        '¿Se piensa en la atenuada? Revisar edad, embarazo, inmunodepresión, asplenia, implante coclear y antivirales recientes.',
        'La alergia al huevo no impide ninguna.'
      ]
    },
    {
      nombre: 'Tétanos, difteria y tos ferina (Td y Tdap)', color: '#3f6b52',
      modalLabels: { tx_intervencionista: 'Inmunoglobulina antitetánica' },
      definicion: 'Td protege contra tétanos y difteria; Tdap añade la tos ferina. Una Tdap si no la recibió desde los 10 años, Td o Tdap cada 10 años, Tdap en cada embarazo y una dosis en la herida cuando toca.',
      fisiopatologia: 'Td contiene toxoides tetánico y diftérico; Tdap añade componentes acelulares de tos ferina. Una serie primaria de 3 dosis da una protección casi total contra el tétanos clínico, que se mantiene al menos 5 años; contra el tétanos no hay inmunidad de grupo, así que cada persona depende de sus propias dosis.',
      epidemiologia: 'Todo adulto. Si completó la serie primaria y recibió al menos una Tdap desde los 10 años: Td o Tdap cada 10 años. Si completó la serie y nunca recibió Tdap desde los 10 años: una Tdap y después Td o Tdap cada 10 años.',
      clinica: 'Embarazo: una Tdap en cada embarazo, de preferencia al principio de las semanas 27 a 36; y si en una embarazada está indicada una vacuna con toxoide tetánico (por ejemplo, por una herida), se usa Tdap.',
      criterios_dx: 'Cuenta el número documentado de dosis con toxoide tetánico y la fecha de la última. Tres o más forman la serie primaria. Con menos de tres, o si se desconoce, se completa la serie.',
      dx_diferencial: 'Contraindicaciones: anafilaxia a una dosis previa o a un componente; y, solo para Tdap, encefalopatía (coma, deterioro del estado de alerta, crisis prolongadas) sin otra causa en los 7 días siguientes a una dosis previa de DTP, DTaP o Tdap. Precauciones: Guillain-Barré en las 6 semanas siguientes a una vacuna con toxoide tetánico; reacción tipo Arthus tras una dosis previa con toxoide diftérico o tetánico (se difiere hasta que pasen al menos 10 años de la última); enfermedad aguda moderada o grave; y, solo para Tdap, trastorno neurológico progresivo o inestable, crisis no controladas o encefalopatía progresiva, hasta que haya tratamiento y el cuadro se estabilice.',
      tx_farmacologico: 'Serie primaria incompleta o ausente: completar 3 dosis, Tdap, luego Td o Tdap al menos 4 semanas después y una tercera de Td o Tdap 6 a 12 meses más tarde (la Tdap se prefiere como primera y puede sustituir a cualquier Td); después Td o Tdap cada 10 años. Herida en quien tiene 3 dosis o más: limpia y menor, una dosis si pasaron más de 10 años desde la última; cualquier otra herida, si pasaron más de 5. En la herida se prefiere Tdap si nunca recibió Tdap o no se sabe.',
      tx_intervencionista: 'El esquema de los CDC habla solo de la vacuna. En el Reino Unido, la inmunoglobulina antitetánica humana se reserva para la profilaxis tras una herida con riesgo de tétanos en el paciente no protegido; su indicación y su dosis se toman de la guía local.',
      seguimiento_ambulatorio: 'Td o Tdap cada 10 años; Tdap en cada embarazo.',
      pronostico: 'Reiniciar la serie porque pasaron muchos años: se completa, no se reinicia. Poner Td a la embarazada herida: se usa Tdap. Reforzar una herida limpia y menor con la última dosis hace 6 años: no toca hasta los 10.',
      algoritmo: [
        'Contar las dosis documentadas con toxoide tetánico.',
        'Menos de 3 o desconocido: completar la serie, Tdap primero.',
        '3 o más y herida limpia y menor: dosis si pasaron más de 10 años.',
        '3 o más y cualquier otra herida: dosis si pasaron más de 5 años.',
        'Embarazo: Tdap, en cada embarazo y también en la herida.'
      ]
    },
    {
      nombre: 'Neumococo', color: '#8c3a34',
      definicion: 'Previene la enfermedad neumocócica. Todo adulto de 50 años o más, y de 19 a 49 con una condición de riesgo. Tras una PCV20 o una PCV21, no hace falta ninguna dosis más.',
      fisiopatologia: 'Hay conjugadas (PCV15, PCV20 y PCV21) y una polisacárida de 23 serotipos (PPSV23). Las previas PCV7 y PCV13 ya no figuran entre las vacunas del esquema, pero cuentan en el historial. La anafilaxia a cualquier vacuna con toxoide diftérico contraindica las conjugadas, no la polisacárida.',
      epidemiologia: 'Todo adulto de 50 años o más. De 19 a 49 años, solo con una condición médica u otro factor de riesgo.',
      factores_riesgo: [
        'Enfermedad crónica: cardiopatía, hepatopatía o neumopatía crónica; diabetes; alcoholismo; tabaquismo.',
        'Inmunodepresión, que permite el intervalo corto de 8 semanas: insuficiencia renal crónica, síndrome nefrótico, inmunodeficiencias, inmunosupresión iatrogénica, neoplasia generalizada, VIH, enfermedad de Hodgkin, leucemia, linfoma, mieloma múltiple, trasplante de órgano sólido, asplenia congénita o adquirida, drepanocitosis u otras hemoglobinopatías.',
        'Implante coclear y fístula de líquido cefalorraquídeo, que también permiten el intervalo corto.'
      ],
      clinica: 'Embarazo: no hay recomendación para la conjugada ni para la polisacárida, por datos limitados. Sin polisacárida disponible: quien recibió PCV15 y no completó la PPSV23 puede completar la serie con una PCV20 o una PCV21.',
      criterios_dx: 'Quien ya recibió una PCV20 o una PCV21 a los 19 años o más no necesita ninguna dosis más. En los demás, lo que falta depende de qué recibió y a qué edad: solo PCV7 se trata como no vacunado, y un historial desconocido también; solo PCV13, solo PPSV23, o PCV13 más PPSV23 tienen cada uno su regla.',
      dx_diferencial: 'Conjugadas: contraindicadas por anafilaxia a una dosis previa, a un componente o a cualquier vacuna con toxoide diftérico. Polisacárida: contraindicada por anafilaxia a una dosis previa o a un componente. Precaución en ambas: enfermedad aguda moderada o grave.',
      tx_farmacologico: 'Sin conjugada previa, historial desconocido o solo PCV7: una PCV20 o una PCV21, y no hace falta más; o una PCV15 seguida de una PPSV23 al menos 1 año después (8 semanas como mínimo en inmunodepresión, implante coclear o fístula de LCR). Solo PCV13: una PCV20 o PCV21 al menos 1 año después. Solo PPSV23: una PCV15, PCV20 o PCV21 al menos 1 año después; si se usa PCV15, no se añade otra PPSV23. PCV13 y PPSV23: desde los 50 años, una PCV20 o PCV21 al menos 5 años después de la última dosis (por decisión compartida si la PPSV23 se aplicó a los 65 o más); de 19 a 49 años, igual pero solo con inmunodepresión, implante coclear o fístula de LCR; con las demás condiciones, ninguna dosis por ahora.',
      seguimiento_ambulatorio: 'No hay revacunación periódica. El adulto de 19 a 49 años con PCV13 y PPSV23 y una enfermedad crónica que no es inmunodepresión se revisa al cumplir 50.',
      pronostico: 'Añadir una PPSV23 después de una PCV20 o PCV21: no se recomienda. Olvidar la PPSV23 tras una PCV15. Esperar un año para la PPSV23 en un inmunodeprimido cuando bastan 8 semanas. Repetir toda la serie en un mayor de 50 con PCV13 y PPSV23: basta una conjugada a los 5 años.',
      algoritmo: [
        '¿50 años o más, o de 19 a 49 con una condición de riesgo?',
        '¿Ya tiene PCV20 o PCV21? Terminó.',
        'Sin conjugada previa: PCV20 o PCV21, o PCV15 seguida de PPSV23.',
        'Con vacunas previas: aplicar la regla según lo recibido y el intervalo.',
        'Inmunodepresión, implante coclear o fístula de LCR: PPSV23 a las 8 semanas.'
      ]
    },
    {
      nombre: 'Herpes zóster', color: '#6b3a5a',
      definicion: 'Previene el herpes zóster con la vacuna recombinante (RZV), en 2 dosis. Todo adulto de 50 años o más, y desde los 19 con inmunodepresión. No previene la varicela.',
      fisiopatologia: 'Recombinante, sin virus vivo. El esquema la indica también en la inmunodepresión, incluido el VIH con cualquier cifra de CD4.',
      epidemiologia: 'Todo adulto de 50 años o más, haya tenido o no herpes zóster y haya recibido o no la vacuna viva previa (ZVL, Zostavax).',
      clinica: 'Inmunodepresión, incluido el VIH con cualquier cifra de CD4: la misma serie de 2 dosis desde los 19 años. Si no hay antecedente documentado de varicela, de vacuna de varicela ni de zóster, se consultan las consideraciones de los CDC para la RZV en el inmunodeprimido y las de la vacuna de varicela. Embarazo: no hay recomendación; se considera diferirla hasta después.',
      criterios_dx: 'No hace falta serología de varicela para vacunar contra zóster. Pero si ya hay una que muestra susceptibilidad a varicela, se sigue primero la recomendación de la vacuna de varicela: la RZV no está indicada para prevenirla y hay pocos datos de su uso en quien nunca tuvo varicela ni fue vacunado contra ella.',
      dx_diferencial: 'Contraindicación: anafilaxia a una dosis previa o a un componente. Precauciones: enfermedad aguda moderada o grave y un episodio actual de herpes zóster.',
      tx_farmacologico: 'Dos dosis de RZV separadas de 2 a 6 meses (intervalo mínimo 4 semanas; si la segunda se aplicó antes, se repite).',
      seguimiento_ambulatorio: 'El esquema no indica refuerzo tras las 2 dosis.',
      pronostico: 'No vacunar porque ya tuvo zóster o ya recibió la vacuna viva: se aplica igual. Aplicarla durante un episodio activo: es precaución, se espera. Pedir serología de varicela antes de vacunar: no hace falta.',
      algoritmo: [
        '¿50 años o más, o 19 o más con inmunodepresión?',
        'El zóster previo y la vacuna viva previa no cambian la indicación.',
        'Dos dosis de RZV, de 2 a 6 meses entre ellas.',
        'Si hay un episodio activo, esperar a que pase.'
      ]
    },
    {
      nombre: 'Virus sincitial respiratorio', color: '#2e6b7a',
      definicion: 'Previene la enfermedad grave por virus sincitial respiratorio (VSR). Dosis única: a los 75 años o más, de 50 a 74 con riesgo aumentado y, en el embarazo, para proteger al lactante.',
      fisiopatologia: 'Tres vacunas para el adulto: Abrysvo, Arexvy y mResvia. En el embarazo solo se usa Abrysvo.',
      epidemiologia: 'Todo adulto de 75 años o más. De 50 a 74 años, solo con riesgo aumentado de enfermedad grave (el tramo de 50 a 59 se incorporó al esquema en la enmienda de abril de 2026). Embarazo: de las 32 semanas 0 días a las 36 semanas 6 días, de septiembre a enero en la mayor parte de EUA continental.',
      factores_riesgo: [
        'Enfermedad cardiovascular crónica: insuficiencia cardiaca, cardiopatía isquémica, cardiopatía congénita. No la hipertensión aislada.',
        'Enfermedad pulmonar crónica: EPOC, enfisema, asma, enfermedad pulmonar intersticial, fibrosis quística.',
        'Enfermedad renal terminal o dependencia de hemodiálisis u otra terapia de reemplazo renal.',
        'Diabetes con daño de órgano (enfermedad renal crónica, neuropatía, retinopatía) o que requiere insulina o un inhibidor de SGLT2.',
        'Enfermedad neurológica o neuromuscular que altera el manejo de secreciones o debilita los músculos respiratorios (disfagia tras un ictus, esclerosis lateral amiotrófica, distrofia muscular). No el ictus sin ese problema.',
        'Hepatopatía crónica (cirrosis) y enfermedad hematológica crónica (drepanocitosis, talasemia).',
        'Obesidad grave (IMC de 40 o más), inmunodepresión moderada o grave y residencia en asilo.',
        'Otras que el médico juzgue: fragilidad, sospecha de una enfermedad crónica no diagnosticada, o vivir en una zona rural o remota donde escalar la atención es difícil.'
      ],
      clinica: 'Embarazo: una dosis de Abrysvo en la ventana y la temporada, aunque haya tenido VSR; la alternativa es el anticuerpo monoclonal nirsevimab al lactante. Fuera de la ventana, la embarazada no se vacuna. En embarazos siguientes no se repite, y el hijo de una madre vacunada en un embarazo previo recibe nirsevimab. Donde la estacionalidad es otra (clima tropical, Alaska), la autoridad sanitaria fija la temporada.',
      criterios_dx: 'Una dosis previa de cualquiera de las tres vacunas basta: no se recomiendan dosis adicionales, y no hay datos que indiquen si hacen falta. El paciente puede autodeclarar su factor de riesgo.',
      complementarios: 'Puede aplicarse junto con cualquier otro producto autorizado para este grupo de edad.',
      dx_diferencial: 'Contraindicación: anafilaxia a un componente. Precaución: enfermedad aguda moderada o grave.',
      tx_farmacologico: 'Una dosis única de Arexvy, Abrysvo o mResvia a los 75 años o más, o de 50 a 74 con riesgo aumentado. Puede aplicarse en cualquier momento, pero conviene a fines del verano y principios del otoño (en EUA continental, idealmente de agosto a octubre). Embarazo: una dosis de Abrysvo de las 32 semanas 0 días a las 36 semanas 6 días, de septiembre a enero.',
      seguimiento_ambulatorio: 'Por ahora, ninguna dosis adicional, tampoco en embarazos siguientes.',
      pronostico: 'Revacunar cada temporada como si fuera la influenza: es dosis única. Vacunar a un adulto sano de 60 años sin factores de riesgo: entre 50 y 74 solo con riesgo. Usar Arexvy o mResvia en la embarazada: solo Abrysvo.',
      algoritmo: [
        '¿Ya recibió alguna vacuna de VSR? No se repite.',
        '¿75 años o más? Una dosis.',
        '¿50 a 74? Una dosis solo si hay un factor de riesgo, que puede autodeclararse.',
        'Embarazo de 32 a 36 semanas en temporada: Abrysvo, o nirsevimab al lactante.'
      ]
    },
    {
      nombre: 'COVID-19', color: '#4a5f7a',
      definicion: 'Previene la COVID-19 grave con la vacuna de la temporada. Es la recomendación que más cambia: este tema enseña su estructura, no la cifra vigente.',
      fisiopatologia: 'Vacunas de ARNm (Moderna, Pfizer-BioNTech), que contienen polietilenglicol, y de proteína subunitaria (Novavax). No hay preferencia entre ellas cuando hay más de una apropiada para la edad.',
      epidemiologia: 'En el esquema 2025: de 19 a 64 años, sin embarazo, al menos una dosis de la vacuna 2024-25; desde los 65, dos o más.',
      clinica: 'Inmunodepresión moderada o grave: serie inicial con el mismo fabricante (3 dosis de ARNm, o 2 de Novavax) y una dosis más 6 meses después (mínimo 2 meses); dosis adicionales por decisión compartida, al menos 2 meses después de la última. Embarazo: desde el 29 de mayo de 2025, una directiva del Departamento de Salud (HHS) cambió las tablas y las notas para la embarazada; la recomendación de rutina la excluye y la tabla 2 la deja sin guía.',
      criterios_dx: 'No vacunado es quien nunca recibió ninguna dosis. En el vacunado, lo que falta depende del fabricante, del número de dosis previas y del intervalo: en la mayoría de los casos, la dosis de la temporada va al menos 8 semanas después de la última.',
      dx_diferencial: 'Contraindicación: anafilaxia tras una dosis previa o a un componente (el polietilenglicol en las de ARNm). Precauciones: alergia no grave diagnosticada a un componente, o reacción alérgica inmediata no grave (en menos de 4 horas) a una dosis previa; miocarditis o pericarditis en las 3 semanas siguientes a una dosis de cualquier vacuna de COVID-19; síndrome inflamatorio multisistémico (MIS-C o MIS-A); enfermedad aguda moderada o grave.',
      tx_farmacologico: 'No vacunado de 19 a 64 años: una dosis de ARNm, o dos de Novavax a las 0 y 3 a 8 semanas. Vacunado antes: una dosis de la temporada al menos 8 semanas después de la última (tras una sola Novavax, otra Novavax a las 3 a 8 semanas). Desde los 65: lo mismo y una segunda dosis 6 meses después (mínimo 2 meses).',
      seguimiento_ambulatorio: 'Por temporada, con la recomendación vigente.',
      pronostico: 'Tratar la cifra de un año como fija. Mezclar fabricantes en la serie inicial del inmunodeprimido: se usa el mismo. Vacunar antes de 8 semanas desde la última dosis.',
      algoritmo: [
        'Revisar la recomendación de la temporada en curso.',
        '¿Nunca vacunado, vacunado antes o inmunodeprimido? Cada uno tiene su serie.',
        'Respetar el intervalo desde la última dosis.',
        'Revisar las precauciones: miocarditis previa, MIS, alergia no grave.'
      ]
    },
    {
      nombre: 'Hepatitis B', color: '#8a6a1f',
      definicion: 'Previene la infección por virus de la hepatitis B. Universal de 19 a 59 años; desde los 60, con factores de riesgo o si la pide.',
      fisiopatologia: 'Engerix-B, Recombivax HB, Heplisav-B y PreHevbrio, y la combinada con hepatitis A (Twinrix). Sus esquemas difieren en número de dosis: 2, 3 o 4.',
      epidemiologia: 'Universal de 19 a 59 años. Desde los 60: debe recibirla quien tiene factores de riesgo, puede recibirla quien no los tiene y la recibe todo el que la pida. Diabetes a los 60 o más: por decisión compartida.',
      factores_riesgo: [
        'Hepatopatía crónica: hepatitis C, cirrosis, hígado graso, hepatopatía alcohólica, hepatitis autoinmune, o ALT o AST por encima de 2 veces el límite superior.',
        'VIH.',
        'Riesgo sexual: pareja de una persona con HBsAg positivo, relaciones no monógamas, consulta por una infección de transmisión sexual, hombres que tienen sexo con hombres.',
        'Uso actual o reciente de drogas inyectadas.',
        'Riesgo de exposición percutánea o mucosa a sangre: convivientes de HBsAg positivo, residentes y personal de instituciones para personas con discapacidad del desarrollo, personal de salud y de seguridad pública con exposición esperable a sangre, diálisis de mantenimiento en cualquier modalidad, prediálisis y diabetes.',
        'Encarcelamiento y viaje a países de endemia alta o intermedia.'
      ],
      clinica: 'Diálisis: 3 dosis de Recombivax HB con la formulación de diálisis (40 mcg en 1 mL) a los 0, 1 y 6 meses, o 4 dosis de Engerix-B de 2 mL (el doble de la dosis habitual) a los 0, 1, 2 y 6 meses. Inmunodepresión desde los 20 años: esas dos opciones, Heplisav-B a los 0 y 1 mes o PreHevbrio a los 0, 1 y 6 meses. Embarazo: la PreHevbrio no se recomienda por falta de datos de seguridad; se usa otra.',
      criterios_dx: 'Serie completa documentada con alguno de los esquemas. Una serie interrumpida no se reinicia: se completan las dosis que faltan.',
      laboratorio: 'ALT o AST por encima de 2 veces el límite superior cuentan como hepatopatía crónica, un factor de riesgo con el que, a partir de los 60 años, se debe vacunar.',
      dx_diferencial: 'Contraindicación: anafilaxia a una dosis previa o a un componente, incluida la levadura. Precaución: enfermedad aguda moderada o grave. PreHevbrio en el embarazo: no recomendada.',
      tx_farmacologico: 'Heplisav-B: 2 dosis con al menos 4 semanas entre ellas. Engerix-B, PreHevbrio o Recombivax HB: 0, 1 y 6 meses (mínimos: 4 semanas de la 1 a la 2, 8 semanas de la 2 a la 3 y 16 semanas de la 1 a la 3). Twinrix: 0, 1 y 6 meses (mínimos de 4 semanas y 5 meses), o acelerado a los 0, 7 y 21 a 30 días con refuerzo a los 12 meses. En diálisis e inmunodepresión, las formulaciones y dosis de Situaciones especiales.',
      pronostico: 'Buscar factores de riesgo en un adulto de 19 a 59 años: a esa edad es universal. Negarla a un mayor de 60 que la pide. Usar la dosis habitual en diálisis: va la formulación de 40 mcg o la doble dosis de Engerix-B.',
      algoritmo: [
        '¿19 a 59 años? Vacunar sin buscar riesgo.',
        '¿60 o más? Vacunar si hay riesgo o si la pide; con diabetes, decisión compartida.',
        'Diálisis o inmunodepresión: formulación y dosis especiales.',
        'Serie interrumpida: completar, no reiniciar.'
      ]
    },

    /* ================== Las de rescate o por indicación ================== */
    {
      nombre: 'Sarampión, rubéola, parotiditis y varicela', color: '#7a1f3d',
      modalLabels: { seguimiento_hospitalario: 'La oportunidad en el hospital' },
      definicion: 'Triple viral (sarampión, parotiditis y rubéola) y vacuna de varicela, las dos de virus vivos atenuados. Se aplican a quien no tiene evidencia de inmunidad.',
      fisiopatologia: 'Al ser vivas, están contraindicadas en el embarazo y en la inmunodepresión grave; un hemoderivado con anticuerpos en los 11 meses previos es precaución.',
      epidemiologia: 'Triple viral: adulto sin evidencia de inmunidad nacido en 1957 o después. Varicela: adulto sin evidencia de inmunidad (haber nacido en EUA antes de 1980 cuenta como evidencia, salvo en la embarazada y el personal de salud).',
      clinica: 'Mujer no embarazada en edad fértil sin inmunidad a rubéola: una dosis de triple viral. Estudiantes de educación superior, viajeros internacionales y convivientes o contactos cercanos de inmunodeprimidos, sin inmunidad: 2 dosis de triple viral con al menos 4 semanas (una si ya tenían una). VIH con CD4 de 15% o más y 200/mm³ o más durante al menos 6 meses, sin inmunidad: triple viral en 2 dosis con 4 semanas o más; la varicela puede considerarse en 2 dosis con 3 meses entre ellas. En brotes de parotiditis pueden indicarse dosis adicionales, incluida una tercera de triple viral, según la recomendación específica para brotes.',
      criterios_dx: 'Triple viral: haber nacido antes de 1957 (salvo personal de salud), vacuna documentada, o evidencia de laboratorio de inmunidad o de enfermedad. El diagnóstico de la enfermedad sin confirmación de laboratorio no cuenta. Varicela: haber nacido en EUA antes de 1980 (salvo embarazada y personal de salud), 2 dosis documentadas con al menos 4 semanas, antecedente de varicela o de herpes zóster diagnosticado o verificado por un profesional, o evidencia de laboratorio.',
      laboratorio: 'Serología de inmunidad (o la de una infección pasada): cuenta como evidencia para las dos. CD4: en el VIH, por debajo de 15% o de 200/mm³ contraindica ambas. Necesitar una prueba de tuberculina o un IGRA es una precaución para la triple viral.',
      dx_diferencial: 'Contraindicaciones para las dos: anafilaxia a una dosis previa o a un componente; inmunodeficiencia grave (tumores hematológicos y sólidos, quimioterapia, inmunodeficiencia congénita, inmunosupresión prolongada, VIH con inmunodepresión grave); embarazo; y antecedente familiar de inmunocompetencia alterada, salvo que se verifique que la persona es inmunocompetente. Precauciones para las dos: hemoderivado con anticuerpos en los 11 meses previos (el intervalo depende del producto) y enfermedad aguda moderada o grave. Solo triple viral: antecedente de trombocitopenia o púrpura trombocitopénica, y necesidad de tuberculina o IGRA. Solo varicela: aciclovir, famciclovir o valaciclovir en las 24 horas previas (y evitarlos 14 días después), y uso de aspirina.',
      tx_farmacologico: 'Triple viral: una dosis en general; dos con al menos 4 semanas en el VIH con CD4 suficiente, estudiantes, viajeros, contactos de inmunodeprimidos y personal de salud. Varicela: 2 dosis con 4 a 8 semanas entre ellas; si ya recibió una, otra al menos 4 semanas después.',
      seguimiento_hospitalario: 'La embarazada sin inmunidad a rubéola o a varicela se vacuna después del parto y antes del alta: triple viral, y la dosis de varicela que le falte.',
      pronostico: 'Aceptar un "ya le dio sarampión" sin laboratorio. Aplicar triple viral a un paciente con VIH y CD4 menor de 200 o de 15%. Dejar ir a la puérpera sin inmunidad a rubéola sin vacunarla.',
      algoritmo: [
        '¿Tiene evidencia de inmunidad? Documentación, laboratorio o, en la varicela, antecedente verificado.',
        'Descartar embarazo, inmunodepresión grave y hemoderivados recientes.',
        'VIH: revisar la cifra y el porcentaje de CD4.',
        'Triple viral: 1 o 2 dosis según la indicación; varicela: 2 dosis.'
      ]
    },
    {
      nombre: 'Virus del papiloma humano', color: '#5a4f8c',
      definicion: 'Previene la infección por el virus del papiloma humano (VPH) con la vacuna nonavalente (Gardasil 9). Todos hasta los 26 años; de 27 a 45, por decisión compartida.',
      epidemiologia: 'Todas las personas hasta los 26 años. De 27 a 45 años, por decisión clínica compartida.',
      clinica: 'Inmunodepresión, incluido el VIH: 3 dosis aunque haya empezado entre los 9 y 14 años. Embarazo: no se aplica hasta después; no hace falta prueba de embarazo antes, y si se vacunó sin saberlo, no se hace nada.',
      criterios_dx: 'Serie completa: inicio a los 9 a 14 años con 2 dosis separadas al menos 5 meses, o 3 dosis si empezó a los 15 o más. Una serie completa de cualquier valencia, con los intervalos recomendados, no necesita dosis adicional.',
      laboratorio: 'Ninguna prueba es requisito: tampoco la de embarazo.',
      dx_diferencial: 'Contraindicación: anafilaxia a una dosis previa o a un componente. Precaución: enfermedad aguda moderada o grave. Embarazo: no recomendada.',
      tx_farmacologico: 'Inicio a los 15 años o más: 3 dosis a los 0, 1 a 2 y 6 meses (mínimos: 4 semanas de la 1 a la 2, 12 semanas de la 2 a la 3 y 5 meses de la 1 a la 3; la dosis aplicada antes se repite). Inicio a los 9 a 14: si recibió una sola dosis, o dos con menos de 5 meses entre ellas, una más.',
      pronostico: 'Dar 2 dosis a quien empieza a los 20 años: son 3. Dar 2 dosis a una persona con VIH que empezó a los 12: son 3. Pedir prueba de embarazo antes de vacunar.',
      algoritmo: [
        '¿26 años o menos? Vacunar. ¿27 a 45? Decisión compartida.',
        '¿A qué edad empezó? 9 a 14: 2 dosis; 15 o más: 3.',
        'Inmunodepresión o VIH: siempre 3.',
        'Embarazo: esperar al posparto, sin prueba previa.'
      ]
    },
    {
      nombre: 'Hepatitis A', color: '#3d5a73',
      definicion: 'Previene la hepatitis A con Havrix, Vaqta o la combinada con hepatitis B (Twinrix). Para quien la pida y para quien tiene riesgo de infección o de enfermedad grave.',
      epidemiologia: 'Cualquier adulto no vacunado que la pida, sin necesidad de identificar un factor de riesgo; y todo el que tenga riesgo de infección o de enfermedad grave por el virus.',
      factores_riesgo: [
        'Hepatopatía crónica: hepatitis B o C, cirrosis, hígado graso, hepatopatía alcohólica, hepatitis autoinmune, o ALT o AST por encima de 2 veces el límite superior.',
        'VIH; hombres que tienen sexo con hombres; uso de drogas inyectadas o no inyectadas; situación de calle.',
        'Trabajo con el virus en un laboratorio de investigación o con primates infectados.',
        'Viaje a países de endemia alta o intermedia, y contacto cercano con un niño adoptado de esos países en sus primeros 60 días de llegada.',
        'Embarazo con riesgo de infección o de desenlace grave.',
        'Entornos de exposición, sin tamizar el riesgo individual: servicios de salud para usuarios de drogas, residencias y centros de día para personas con discapacidad del desarrollo.'
      ],
      criterios_dx: 'Serie completa documentada: 2 dosis de vacuna de hepatitis A o 3 de Twinrix.',
      laboratorio: 'ALT o AST por encima de 2 veces el límite superior cuentan como hepatopatía crónica, y la hepatopatía crónica es indicación.',
      dx_diferencial: 'Contraindicación: anafilaxia a una dosis previa o a un componente, incluida la neomicina (y la levadura en Twinrix). Precaución: enfermedad aguda moderada o grave.',
      tx_farmacologico: 'Havrix: 2 dosis con 6 a 12 meses entre ellas. Vaqta: con 6 a 18 meses (mínimo 6). Twinrix: 0, 1 y 6 meses (mínimos de 4 semanas y 5 meses); para un viaje, acelerado a los 0, 7 y 21 a 30 días con refuerzo a los 12 meses. Adopción internacional: la primera dosis en cuanto se planea, de preferencia al menos 2 semanas antes de la llegada del niño.',
      pronostico: 'Negarla a quien la pide porque no tiene un factor de riesgo. Olvidar la hepatopatía crónica como indicación, incluido el hígado graso. Empezar la serie del viajero con el esquema estándar de Twinrix cuando hay prisa: existe el acelerado.',
      algoritmo: [
        '¿La pide? Se aplica.',
        '¿Hay riesgo de infección o de enfermedad grave? Se aplica.',
        'Havrix o Vaqta en 2 dosis, o Twinrix en 3.',
        'Viaje próximo: Twinrix acelerado con refuerzo al año.'
      ]
    },
    {
      nombre: 'Meningococo y Haemophilus influenzae tipo b', color: '#6b4f2a',
      definicion: 'MenACWY (Menveo, MenQuadfi), MenB (Bexsero, Trumenba), las pentavalentes MenABCWY y la de Haemophilus influenzae tipo b (Hib). En el adulto se indican por condición, no por edad.',
      fisiopatologia: 'Menveo lleva una proteína relacionada con el toxoide diftérico (CRM197); MenQuadfi y Penbraya, toxoide tetánico. Por eso la anafilaxia a una vacuna con toxoide diftérico o CRM197 contraindica Menveo, y la anafilaxia a una con toxoide tetánico, MenQuadfi y Penbraya.',
      epidemiologia: 'No son de rutina en el adulto sano. Excepciones: MenB de 16 a 23 años sin riesgo aumentado, por decisión compartida (de preferencia de 16 a 18); y una dosis de MenACWY a universitarios de primer año que viven en residencia (si no la recibieron a los 16 o después) y a reclutas militares.',
      factores_riesgo: [
        'Asplenia anatómica o funcional, incluida la drepanocitosis: MenACWY, MenB y Hib.',
        'Deficiencia persistente del complemento o uso de inhibidores del complemento (eculizumab, ravulizumab): MenACWY y MenB.',
        'VIH: MenACWY.',
        'Microbiólogos expuestos de rutina a Neisseria meningitidis: MenACWY y MenB.',
        'Viaje a países con enfermedad meningocócica hiperendémica o epidémica: MenACWY.',
        'Trasplante de progenitores hematopoyéticos: Hib.'
      ],
      clinica: 'Embarazo: MenB se difiere hasta después por falta de datos, salvo riesgo aumentado con beneficio mayor que el riesgo. Esplenectomía electiva: Hib de preferencia al menos 14 días antes.',
      criterios_dx: 'Serie primaria documentada y, en MenACWY y MenB, los refuerzos que tocan mientras persista el riesgo. En MenB, todas las dosis con la misma marca.',
      complementarios: 'MenACWY y MenB pueden aplicarse el mismo día, en sitios anatómicos distintos si es posible. Si las dos tocan el mismo día, una dosis de Penbraya puede sustituirlas; desde junio de 2025 también la MenABCWY de GSK (Penmenvy).',
      dx_diferencial: 'Contraindicación para todas: anafilaxia a una dosis previa o a un componente. Menveo: anafilaxia a cualquier vacuna con toxoide diftérico o CRM197. MenQuadfi y Penbraya: anafilaxia a una vacuna con toxoide tetánico. Precauciones de MenB: embarazo y, solo Bexsero, sensibilidad al látex. Precaución para todas: enfermedad aguda moderada o grave.',
      tx_farmacologico: 'MenACWY en asplenia, deficiencia o inhibidores del complemento y VIH: 2 dosis con al menos 8 semanas, refuerzo a los 5 años y cada 5 años si persiste el riesgo. Viaje o microbiólogos: una dosis, con el mismo refuerzo. MenB con riesgo aumentado: 3 dosis a los 0, 1 a 2 y 6 meses (si la segunda fue 6 meses o más tras la primera, no hace falta la tercera); refuerzo al año y cada 2 a 3 años si persiste el riesgo. MenB por decisión compartida: 2 dosis con al menos 6 meses. Hib: en asplenia, una dosis si nunca la recibió; tras un trasplante de progenitores hematopoyéticos, 3 dosis con 4 semanas entre ellas desde los 6 a 12 meses del trasplante, sin importar las previas.',
      seguimiento_ambulatorio: 'MenACWY cada 5 años y MenB cada 2 a 3 años mientras persista el riesgo. El esquema no indica refuerzos de Hib.',
      pronostico: 'Olvidar los refuerzos en un paciente con eculizumab o asplenia. Cambiar de marca de MenB a mitad de la serie. Llegar a una esplenectomía electiva sin Hib ni meningococo.',
      algoritmo: [
        '¿Asplenia, complemento o inhibidor del complemento? MenACWY, MenB y, en asplenia, Hib.',
        '¿VIH? MenACWY en 2 dosis.',
        'Esplenectomía programada: vacunar al menos 14 días antes.',
        'Agendar los refuerzos mientras persista el riesgo.'
      ]
    },
    {
      nombre: 'Poliomielitis y mpox', color: '#4f6b3a',
      definicion: 'Vacuna inactivada de poliovirus (IPV) para completar la serie de quien no la tiene, y Jynneos para quien está en riesgo de mpox. Ninguna es de rutina para todos.',
      epidemiologia: 'Polio: adulto no vacunado o con serie incompleta, sabido o sospechado; la mayoría de los nacidos y criados en EUA pueden darse por vacunados. Mpox: solo con riesgo.',
      factores_riesgo: [
        'Mpox: hombres gais o bisexuales y otros hombres que tienen sexo con hombres, y personas trans o no binarias, que en los últimos 6 meses tuvieron una infección de transmisión sexual nueva, más de una pareja sexual, sexo en un sitio comercial o sexo en un evento masivo en una zona con transmisión.',
        'Mpox: las parejas sexuales de esas personas, y quien prevé estar en esas situaciones.',
        'Polio: riesgo aumentado de exposición en quien ya completó la serie, que permite un refuerzo único de por vida.'
      ],
      clinica: 'Mpox en el embarazo: no hay recomendación por falta de datos, pero la embarazada con algún factor de riesgo puede recibirla. Personal de salud: la vacuna de mpox no se recomienda de rutina por riesgo ocupacional. Polio en el embarazo: es precaución.',
      criterios_dx: 'Polio: la serie primaria completa es de al menos 3 dosis de IPV o de vacuna oral trivalente, en cualquier combinación; el autorreporte de dosis previas se acepta.',
      dx_diferencial: 'IPV: contraindicada por anafilaxia a una dosis previa o a un componente; precaución en el embarazo y en la enfermedad aguda moderada o grave. Jynneos: contraindicada por anafilaxia; precaución en la enfermedad aguda moderada o grave.',
      tx_farmacologico: 'IPV: las dosis que falten (1, 2 o 3) hasta completar 3; un refuerzo único de por vida si hay riesgo aumentado de exposición. Mpox: 2 dosis con 28 días entre ellas.',
      pronostico: 'Reiniciar la serie de polio en vez de completarla. Pedir comprobante escrito de la polio: el autorreporte basta. Vacunar de rutina contra mpox al personal de salud.',
      algoritmo: [
        'Polio: ¿cuántas dosis tiene, por registro o por su palabra? Completar hasta 3.',
        'Mpox: buscar los factores de riesgo de los últimos 6 meses.',
        'Mpox: 2 dosis con 28 días.'
      ]
    },

    /* ================= Situaciones que cambian el esquema ================= */
    {
      nombre: 'Embarazo', color: '#8c3a5a',
      modalLabels: {
        definicion: 'Qué cambia', epidemiologia: 'Lo que se aplica en el embarazo', factores_riesgo: 'Lo que se aplica si hay riesgo',
        clinica: 'Lo que espera al posparto', criterios_dx: 'Evidencia de inmunidad en la embarazada', laboratorio: 'Pruebas',
        dx_diferencial: 'Contraindicadas, no recomendadas o sin guía', tx_farmacologico: 'Esquema'
      },
      definicion: 'El embarazo añade vacunas (Tdap y, en temporada, VSR) y aparta otras: las vivas y las que no tienen datos de seguridad.',
      epidemiologia: 'Tdap en cada embarazo, de preferencia al principio de las semanas 27 a 36. Influenza inactivada o recombinante en la temporada. VSR: Abrysvo de las 32 semanas 0 días a las 36 semanas 6 días, de septiembre a enero (o nirsevimab al lactante). Hepatitis B si está indicada, con cualquier vacuna menos PreHevbrio.',
      factores_riesgo: [
        'Hepatitis A, si hay riesgo de infección o de desenlace grave durante el embarazo.',
        'MenB solo si el riesgo es aumentado y el beneficio supera los riesgos.',
        'Mpox (Jynneos) si hay algún factor de riesgo.'
      ],
      clinica: 'Sin inmunidad a rubéola: triple viral después del parto, antes del alta. Sin inmunidad a varicela: después del parto y antes del alta, la dosis que falte (o la primera de dos, con la segunda a las 4 a 8 semanas). VPH: después del embarazo. Zóster: considerar diferirla hasta después.',
      criterios_dx: 'Para la varicela, haber nacido en EUA antes de 1980 no cuenta como evidencia de inmunidad en la embarazada. Para la rubéola, cuentan la vacuna documentada o el laboratorio.',
      laboratorio: 'No hace falta prueba de embarazo antes de la vacuna del VPH; si se aplicó sin saber del embarazo, no se hace nada.',
      dx_diferencial: 'Contraindicadas: triple viral, varicela y la atenuada de influenza. No recomendadas: VPH, PreHevbrio y la vacuna de VSR fuera de la ventana. Precaución: MenB e IPV. Sin recomendación: neumococo y zóster. COVID-19: sin guía en la tabla 2 desde la directiva del HHS del 29 de mayo de 2025. VSR en embarazos siguientes: no se repite.',
      tx_farmacologico: 'Tdap, una dosis en cada embarazo; si por una herida está indicado el toxoide tetánico, también Tdap. Abrysvo, una dosis de las 32 semanas 0 días a las 36 semanas 6 días, de septiembre a enero. Influenza: inactivada o recombinante.',
      pronostico: 'Omitir la Tdap porque ya se aplicó en el embarazo anterior: es en cada embarazo. Repetir el VSR en el embarazo siguiente: no se repite, y el lactante recibe nirsevimab. Dar el alta a una puérpera sin inmunidad a rubéola sin triple viral.',
      algoritmo: [
        'Semanas 27 a 36: Tdap, en cada embarazo.',
        'Semanas 32 a 36 en temporada: Abrysvo, o nirsevimab al lactante.',
        'Influenza en la temporada, nunca la atenuada.',
        'Antes del alta: triple viral o varicela si falta inmunidad.'
      ]
    },
    {
      nombre: 'Inmunodepresión, VIH y asplenia', color: '#2c4a6b',
      modalLabels: {
        definicion: 'Qué cambia', epidemiologia: 'Lo que se adelanta o se añade', factores_riesgo: 'Quién cuenta como inmunodeprimido para el neumococo',
        clinica: 'Contactos y convivientes', criterios_dx: 'VIH: el corte de CD4', laboratorio: 'Pruebas',
        dx_diferencial: 'Lo contraindicado', tx_farmacologico: 'Esquema por vacuna'
      },
      definicion: 'La inmunodepresión contraindica las vacunas vivas (triple viral, varicela y la atenuada de influenza) y adelanta o añade otras: neumococo con intervalo corto, zóster desde los 19, VPH en 3 dosis, COVID-19 con serie ampliada.',
      epidemiologia: 'Neumococo a cualquier edad desde los 19. Zóster recombinante desde los 19 (el VIH con cualquier cifra de CD4). VPH siempre en 3 dosis. Hepatitis B con formulaciones especiales desde los 20. Meningococo y Hib en asplenia; meningococo en la deficiencia del complemento, con inhibidores del complemento y en el VIH.',
      factores_riesgo: [
        'Insuficiencia renal crónica y síndrome nefrótico.',
        'Inmunodeficiencias e inmunosupresión iatrogénica.',
        'Neoplasia generalizada, enfermedad de Hodgkin, leucemia, linfoma, mieloma múltiple.',
        'VIH y trasplante de órgano sólido.',
        'Asplenia congénita o adquirida, drepanocitosis u otras hemoglobinopatías.'
      ],
      clinica: 'Convivientes y contactos cercanos de un inmunodeprimido, sin inmunidad: 2 dosis de triple viral. Contactos y cuidadores de un inmunodeprimido grave en ambiente protegido: no reciben la atenuada de influenza; si la recibieron, evitan atenderlo 7 días.',
      criterios_dx: 'En el VIH, las vacunas vivas se deciden con la cifra y el porcentaje de CD4: con 15% o más y 200/mm³ o más, triple viral (tras al menos 6 meses con esas cifras) y varicela a considerar; por debajo de cualquiera de los dos, contraindicadas.',
      laboratorio: 'CD4, cifra y porcentaje: los dos cortes cuentan, y basta que uno esté por debajo para contraindicar las vivas.',
      dx_diferencial: 'Triple viral y varicela: contraindicadas en la inmunodeficiencia grave (tumores hematológicos y sólidos, quimioterapia, inmunodeficiencia congénita, inmunosupresión prolongada, VIH con inmunodepresión grave). Atenuada de influenza: contraindicada en cualquier inmunodepresión, incluido el VIH, y en la asplenia.',
      tx_farmacologico: 'Neumococo: si se empieza con PCV15, la PPSV23 puede ir a las 8 semanas; con PCV13 y PPSV23 previas, PCV20 o PCV21 a los 5 años desde los 19. Zóster: RZV en 2 dosis de 2 a 6 meses. VPH: 3 dosis. Hepatitis B desde los 20: Recombivax HB de diálisis (3 dosis), Engerix-B de 2 mL (4 dosis), Heplisav-B (0 y 1 mes) o PreHevbrio (0, 1 y 6 meses). Asplenia y complemento: MenACWY en 2 dosis con refuerzo cada 5 años, MenB en 3 dosis con refuerzo al año y cada 2 a 3 años; en asplenia, una dosis de Hib. Trasplante de progenitores hematopoyéticos: Hib en 3 dosis desde los 6 a 12 meses. Trasplante de órgano sólido de 19 a 64 años: influenza de dosis alta o adyuvada como opciones aceptables. COVID-19: serie inicial con el mismo fabricante y dosis adicionales por decisión compartida.',
      pronostico: 'Aplicar la atenuada de influenza a un paciente con VIH bien controlado: está contraindicada en cualquier inmunodepresión. Esperar 1 año para la PPSV23 cuando bastan 8 semanas. Dar 2 dosis de VPH a un adulto joven con VIH. Negar la zóster recombinante por CD4 bajos.',
      algoritmo: [
        'Apartar las vivas: triple viral, varicela y la atenuada de influenza.',
        'VIH: con CD4 de 15% o más y 200 o más, la triple viral sí.',
        'Adelantar neumococo, zóster, VPH de 3 dosis y hepatitis B especial.',
        'Asplenia o complemento: meningococo con refuerzos y, en asplenia, Hib.'
      ]
    },
    {
      nombre: 'Personal de salud', color: '#3f6b6b',
      modalLabels: {
        definicion: 'Qué cambia', epidemiologia: 'Lo que le toca', criterios_dx: 'Evidencia de inmunidad en el personal de salud',
        clinica: 'Lo que no le toca', tx_farmacologico: 'Esquema'
      },
      definicion: 'El personal de salud tiene sus propias reglas: la fecha de nacimiento no le sirve como evidencia de inmunidad a sarampión, rubéola, parotiditis ni varicela.',
      epidemiologia: 'Influenza cada año. Hepatitis B cuando hay exposición esperable a sangre o a líquidos contaminados con sangre. Tdap y después Td o Tdap cada 10 años. Triple viral y varicela si falta evidencia de inmunidad.',
      clinica: 'Quien atiende a inmunodeprimidos graves en ambiente protegido no debe recibir la atenuada de influenza; si la recibió, evita atenderlos 7 días. La vacuna de mpox no se recomienda de rutina por riesgo ocupacional.',
      criterios_dx: 'Triple viral: nacido antes de 1957 sin evidencia de inmunidad, considerar 2 dosis con al menos 4 semanas para sarampión o parotiditis, o una para rubéola; nacido en 1957 o después sin evidencia, 2 dosis con al menos 4 semanas para sarampión o parotiditis, o al menos una para rubéola. Varicela: sin evidencia de inmunidad, aunque haya nacido en EUA antes de 1980, una dosis si ya recibió una, o 2 con 4 a 8 semanas.',
      tx_farmacologico: 'Triple viral: 2 dosis con al menos 4 semanas (sarampión o parotiditis), o al menos una (rubéola). Varicela: 2 dosis con 4 a 8 semanas, o una si ya tenía una. Hepatitis B: la serie completa según el producto. Influenza: una dosis cada año.',
      pronostico: 'Dar por inmune a sarampión a un médico nacido antes de 1957 solo por su edad. Dar por inmune a varicela a una enfermera nacida en EUA antes de 1980 sin otra evidencia. Aplicar la atenuada de influenza a quien trabaja en una unidad de trasplante con aislamiento protector.',
      algoritmo: [
        'Pedir evidencia de inmunidad: la fecha de nacimiento no cuenta.',
        'Completar triple viral y varicela si falta.',
        'Hepatitis B si hay exposición esperable a sangre.',
        'Influenza cada año; nunca la atenuada si atiende a inmunodeprimidos graves en aislamiento.'
      ]
    },
    {
      nombre: 'Contraindicaciones, precauciones e intervalos', color: '#5c5c6b',
      modalLabels: {
        definicion: 'Las dos palabras', epidemiologia: 'Lo que vale para todas', criterios_dx: 'Cuándo una dosis cuenta',
        clinica: 'Historial incompleto o desconocido', dx_diferencial: 'Lo propio de cada vacuna', tx_farmacologico: 'Intervalos mínimos que más se usan'
      },
      definicion: 'Contraindicación: la vacuna no se aplica. Precaución: en general se difiere, pero puede indicarse si el beneficio de la protección supera el riesgo de una reacción adversa.',
      epidemiologia: 'Anafilaxia a una dosis previa o a un componente: contraindicación para todas las vacunas. Enfermedad aguda moderada o grave, con o sin fiebre: precaución para todas.',
      clinica: 'Si el historial está incompleto o se desconoce, se aplican las vacunas recomendadas. Una serie con intervalos largos entre dosis no se reinicia ni se le añaden dosis.',
      criterios_dx: 'Para contar intervalos, 4 semanas son 28 días, y los de 4 meses o más se cuentan por meses calendario. Una dosis aplicada hasta 4 días antes de la edad o del intervalo mínimo es válida; aplicada 5 días o más antes, no cuenta y se repite, separada de la dosis inválida por el intervalo mínimo.',
      dx_diferencial: 'Vivas (triple viral y varicela): embarazo, inmunodeficiencia grave, antecedente familiar de inmunocompetencia alterada no verificada; hemoderivado con anticuerpos en los 11 meses previos como precaución. Influenza: Guillain-Barré en las 6 semanas siguientes a una dosis previa. Tdap: encefalopatía en los 7 días siguientes a una vacuna de tos ferina. Td y Tdap: reacción tipo Arthus previa (esperar 10 años). Zóster: episodio actual. COVID-19: miocarditis o pericarditis en las 3 semanas siguientes a una dosis.',
      tx_farmacologico: 'Zóster recombinante: 4 semanas entre las 2 dosis (lo recomendado es de 2 a 6 meses). VPH: 4 semanas, 12 semanas y 5 meses. Hepatitis B de 3 dosis: 4 semanas, 8 semanas y 16 semanas. Triple viral: 4 semanas. Varicela: 4 semanas. PCV15 a PPSV23: 8 semanas en inmunodepresión, implante coclear o fístula de LCR (si no, 1 año). MenACWY de 2 dosis: 8 semanas. Mpox: 28 días.',
      pronostico: 'Diferir por un cuadro leve: la precaución es la enfermedad moderada o grave. Reiniciar una serie porque pasó mucho tiempo. Dar por válida una dosis adelantada 5 días o más.',
      algoritmo: [
        '¿Anafilaxia a esta vacuna o a un componente? No se aplica.',
        '¿Enfermedad aguda moderada o grave? Diferir, en general.',
        '¿Vacuna viva? Descartar embarazo e inmunodepresión grave.',
        '¿Cuenta la dosis previa? Hasta 4 días antes del mínimo, sí.'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Estos son los cuatro pasos para usar el esquema, cuándo diferir, cuándo una dosis no cuenta y qué se notifica.',
    parametros: [
      'Paso 1: las vacunas que tocan por edad (tabla 1).',
      'Paso 2: lo que añade cada condición médica u otra indicación (tabla 2).',
      'Paso 3: en las notas de cada vacuna, el tipo, las dosis, los intervalos y las situaciones especiales.',
      'Paso 4: las contraindicaciones y las precauciones (apéndice).'
    ],
    criterios_uci_general: 'La enfermedad aguda moderada o grave, con o sin fiebre, es precaución para todas las vacunas: en general se difiere. Las precauciones propias de cada vacuna (Guillain-Barré tras una dosis previa, zóster activo, antivirales recientes antes de la varicela, hemoderivados recientes antes de las vivas) se revisan en el apéndice.',
    criterios_tips_general: 'Una dosis aplicada 5 días o más antes de la edad o del intervalo mínimo no cuenta y se repite, separada de la dosis inválida por el intervalo mínimo. Hasta 4 días antes, es válida.',
    criterios_trasplante_general: 'Los casos sospechosos de enfermedades prevenibles por vacunación que son de notificación, y los brotes, se informan a la autoridad sanitaria local. Los eventos adversos clínicamente significativos se notifican al sistema de vigilancia de eventos adversos de vacunas (en EUA, VAERS).',
    prevencion: 'Si el historial está incompleto o se desconoce, se aplican las vacunas recomendadas, sin reiniciar series ni añadir dosis por intervalos largos. La puérpera sin inmunidad a rubéola o a varicela se vacuna después del parto y antes del alta.'
  }
};

/* ---------------- Citas ---------------- */
// Por campo y 1-based. [1] es el esquema de los CDC/ACIP; junto a cada ficha, las páginas que
// sostienen los campos de la regla mínima (criterios_dx, laboratorio, tx_farmacologico).
export const compCites = {
  // [1] p. 1 (lista de vacunas), p. 2 (tabla 1: LAIV3 de 19 a 49), p. 7 ("Age 65 years or older:
  // Any one of HD-IIV3, RIV3, or aIIV3 is preferred"; "Persons with an egg allergy can receive any
  // influenza vaccine"; "For the 2025-26 season, see the 2025-26 ACIP influenza vaccine
  // recommendations"), p. 13 (apéndice: "If using ccIIV3, administer in medical setting under
  // supervision"; antivirales "within the previous 48 hours ... 5 days ... 17 days").
  'Influenza': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 11 ("Persons with 3 or more doses of tetanus-toxoid-containing vaccine: For clean and
  // minor wounds, administer Tdap or Td if more than 10 years since last dose ... for all other
  // wounds ... more than 5 years"; "If a tetanus-toxoid-containing vaccine is indicated for a
  // pregnant woman, use Tdap"), p. 14 (apéndice). [2] p. 5 ("Primary immunisation with a
  // three-dose regimen provides near-total protection against clinical disease, maintained for at
  // least 5 years"; "there is no herd immunity") y p. 11 ("In the UK, hTIG is reserved for
  // post-exposure prophylaxis in unprotected patients with tetanus-prone wounds").
  'Tétanos, difteria y tos ferina (Td y Tdap)': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [2], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 9 (rutina desde los 50; 19 a 49 con condiciones; "Previously received both PCV13 and
  // PPSV23, AND PPSV23 was received at age 65 years or older: Based on shared clinical
  // decision-making"; "Alcoholism, chronic heart/liver/lung disease, cigarette smoking, or
  // diabetes mellitus: no additional PCV or PPSV23 doses recommended at this time. Review
  // pneumococcal recommendations when age 50 years or older"; "Adults aged 19 years and older who
  // have received PCV20 or PCV21: no additional pneumococcal vaccine dose recommended"),
  // p. 10 (las dos listas de condiciones; PCV20 o PCV21 si no hay PPSV23), p. 14 (apéndice).
  'Neumococo': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 12 ("2-dose series ... 2-6 months apart (minimum interval: 4 weeks; repeat dose if
  // administered too soon), regardless of previous herpes zoster or history of zoster vaccine
  // live"; "Serologic evidence of prior varicella is not necessary for zoster vaccination.
  // However, if serologic evidence of varicella susceptibility becomes available, providers
  // should follow ACIP guidelines for varicella vaccination first"), p. 14 ("Current episode of
  // herpes zoster" como precaución).
  'Herpes zóster': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 1 y p. 15 (enmienda del 27 abr 2026, 50 a 59 años), p. 10 (embarazo: "32 weeks 0 days
  // through 36 weeks and 6 days gestation from September through January"; "Either maternal RSV
  // vaccination with Abrysvo or infant immunization with nirsevimab"; 75 o más), p. 11 (50 a 74;
  // la lista de factores; "People can self-attest to the presence of a risk factor"; "ideally
  // August through October"), p. 14 (apéndice), p. 15 ("RSV vaccine can be administered with any
  // product licensed in this age group").
  'Virus sincitial respiratorio': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], complementarios: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 4-5 (series por fabricante; "at least 8 weeks after the most recent dose"; "Use vaccine
  // from the same manufacturer for all doses in the initial vaccination series"; "There is no
  // preferential recommendation"), p. 3 (tabla 2: embarazo en gris), p. 13 (apéndice; nota 3:
  // "mRNA COVID-19 vaccines contain polyethylene glycol (PEG)"), p. 15 ("As of May 29, 2025, the
  // schedule incorporates the HHS directive ... Changes were made to tables and notes for
  // COVID-19 vaccines in pregnant women").
  'COVID-19': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 6 ("Age 60 years or older with known risk factors ... should receive"; "without known
  // risk factors ... may receive"; "Any adult age 60 years of age or older who requests HepB
  // vaccination should receive"; ALT o AST "greater than twice the upper limit of normal";
  // diálisis "Dialysis Formulation 1 mL = 40 mcg" y "2 mL dose"; "Age 20 years or older with an
  // immunocompromising condition"), p. 1 ("Do not restart or add doses to vaccine series if there
  // are extended intervals between doses"), p. 14 (apéndice: levadura; PreHevbrio en el embarazo).
  'Hepatitis B': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 7 ("diagnosis of disease without laboratory confirmation is not evidence of immunity";
  // VIH "CD4 percentages >=15% and CD4 count >=200 cells/mm3 for at least 6 months"; "after
  // pregnancy (before discharge from health care facility): 1 dose"), p. 12 (varicela: evidencia de
  // inmunidad, "Vaccination may be considered (2 doses 3 months apart)"), p. 14 (apéndice: "Need
  // for tuberculin skin testing or interferon-gamma release assay (IGRA) testing"; antivirales
  // "24 hours before vaccination (avoid use of these antiviral drugs for 14 days after").
  'Sarampión, rubéola, parotiditis y varicela': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_hospitalario: [1], pronostico: [1] },
  // [1] p. 7 ("Age 15 years or older at initial vaccination: 3-dose series at 0, 1-2 months,
  // 6 months (minimum intervals ...)"; "Immunocompromising conditions, including HIV infection:
  // complete 3-dose series, even for those who initiate vaccination at age 9 through 14 years";
  // "Pregnancy testing is not needed before vaccination"), p. 14 (apéndice).
  'Virus del papiloma humano': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 5 ("Any person who is not fully vaccinated and requests vaccination (identification of
  // risk factor not required)"; Havrix 6-12 meses, Vaqta 6-18; Twinrix 0, 1, 6 y acelerado; ALT o
  // AST "greater than twice the upper limit of normal"; adopción "preferably at least 2 weeks before
  // adoptee's arrival"), p. 6 (embarazo; entornos de exposición), p. 14 (apéndice: neomicina).
  'Hepatitis A': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 5 (Hib: asplenia, "preferably at least 14 days before splenectomy"; HSCT "3-dose series
  // 4 weeks apart starting 6-12 months after successful transplant"), p. 8 (MenACWY "2-dose primary
  // series ... at least 8 weeks apart; 1 booster dose 5 years after"; MenB "3-dose primary series
  // at 0, 1-2, 6 months"; "Booster doses: 1 booster dose one year after primary series and every
  // 2-3 years"; "use same brand for all doses"; Penbraya), p. 14 (apéndice: CRM197, toxoide
  // tetánico, látex), p. 15 (Penmenvy, 25 jun 2025).
  'Meningococo y Haemophilus influenzae tipo b': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], complementarios: [1], dx_diferencial: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 9 (mpox: "complete 2-dose series, 28 days apart"; los factores; embarazo; personal de
  // salud), p. 10 (polio: "Self-report of previous doses acceptable" está en la tabla 2;
  // "Complete primary series consists of at least 3 doses of IPV or trivalent oral poliovirus
  // vaccine (tOPV) in any combination"; "may administer one lifetime IPV booster"), p. 14.
  'Poliomielitis y mpox': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 3 (tabla 2, columna de embarazo), p. 6-12 (notas: Tdap "preferably in early part of
  // gestational weeks 27-36"; Abrysvo; varicela "regardless of whether U.S.-born before 1980";
  // VPH "Pregnancy testing is not needed"; zóster "Consider delaying RZV until after pregnancy";
  // neumococo "no recommendation for PCV or PPSV23"), p. 13-14 (apéndice), p. 15 (directiva HHS).
  'Embarazo': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 3 (tabla 2), p. 6 (hepatitis B desde los 20), p. 7 (VPH; triple viral en el VIH;
  // contactos), p. 7 (influenza: trasplante de órgano sólido; contactos de inmunodeprimidos graves),
  // p. 8 (meningococo), p. 10 (la lista de inmunodepresión para el neumococo), p. 12 (zóster
  // "including persons with HIV regardless of CD4 count"; varicela), p. 13-14 (apéndice).
  'Inmunodepresión, VIH y asplenia': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 3 (tabla 2, columna de personal de salud), p. 6 (hepatitis B: "health care and public
  // safety personnel with reasonably anticipated risk for exposure to blood"), p. 7 (influenza y
  // LAIV3 en contactos), p. 8 (triple viral: "Born before 1957 ... Consider 2-dose series"; "Born in
  // 1957 or later ... complete 2-dose series"), p. 9 (mpox: "not routinely recommended"), p. 12
  // (varicela "regardless of whether U.S.-born before 1980").
  'Personal de salud': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 1 ("Administer recommended vaccines if vaccination history is incomplete or unknown. Do
  // not restart or add doses"), p. 4 ("4 weeks = 28 days. Intervals of >=4 months are determined
  // by calendar months"; "Vaccine doses administered <=4 days before the minimum age or interval
  // are considered valid. Doses ... administered >=5 days earlier ... should be repeated"),
  // p. 13-14 (apéndice, notas 1 y 2: definición de contraindicación y de precaución), y los
  // intervalos de las notas de cada vacuna (p. 6-12).
  'Contraindicaciones, precauciones e intervalos': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] }
};

export const estigmas = [];
export const biopsia = null;
export const escalaRefs = {
  'Las siete casillas de la tabla 2': [1],
  'Neumococo: qué falta según lo recibido': [1],
  'Tétanos en el manejo de heridas': [1],
  'Virus sincitial respiratorio: a quién y cuándo': [1],
  'Validez de una dosis: intervalos y edades mínimas': [1],
  'Evidencia de inmunidad a sarampión, rubéola, parotiditis y varicela': [1],
  'Contraindicación frente a precaución': [1],
  'Vacunas vivas: cuándo no': [1]
};
export const escalaCalc = {
  'Neumococo: qué falta según lo recibido': 'vac-neumococo',
  'Tétanos en el manejo de heridas': 'vac-tetanos-herida',
  'Virus sincitial respiratorio: a quién y cuándo': 'vac-vsr',
  'Validez de una dosis: intervalos y edades mínimas': 'vac-dosis-valida'
};
export const diagCites = { laboratorio: [1] };
export const diagnosticoIntro = 'El esquema se lee en cuatro pasos: lo que toca por edad, lo que añade cada condición, las notas de cada vacuna y las contraindicaciones. Si el historial está incompleto o se desconoce, se aplican las vacunas recomendadas.';
export const clasificacionCite = [1];
export const seguimientoCite = [1];

export const compGroups = [
  { title: 'Las que tocan por edad', items: [
    'Influenza',
    'Tétanos, difteria y tos ferina (Td y Tdap)',
    'Neumococo',
    'Herpes zóster',
    'Virus sincitial respiratorio',
    'COVID-19',
    'Hepatitis B'
  ] },
  { title: 'Las de rescate o por indicación', items: [
    'Sarampión, rubéola, parotiditis y varicela',
    'Virus del papiloma humano',
    'Hepatitis A',
    'Meningococo y Haemophilus influenzae tipo b',
    'Poliomielitis y mpox'
  ] },
  { title: 'Situaciones que cambian el esquema', items: [
    'Embarazo',
    'Inmunodepresión, VIH y asplenia',
    'Personal de salud',
    'Contraindicaciones, precauciones e intervalos'
  ] }
];
export const complicacionesIntro = 'Las 7 primeras fichas son las vacunas que tocan por edad; las 5 siguientes, las de rescate o por indicación; las 4 últimas, las situaciones que cambian el esquema: embarazo, inmunodepresión, personal de salud, y contraindicaciones e intervalos.';
export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Cómo leer el esquema' },
  { id: 'clasificacion', label: 'Reglas y calculadoras' },
  { id: 'complicaciones', label: 'Vacunas y situaciones' },
  { id: 'seguimiento', label: 'En cada consulta' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'Qué previene y para quién',
  fisiopatologia: 'Tipo de vacuna',
  epidemiologia: 'A quién se indica por edad',
  factores_riesgo: 'A quién más se indica',
  clinica: 'Situaciones especiales',
  criterios_dx: 'Cómo saber si ya está protegido',
  laboratorio: 'Laboratorio que cambia la decisión',
  complementarios: 'Junto con otras vacunas',
  dx_diferencial: 'Contraindicaciones y precauciones',
  tx_farmacologico: 'Esquema, dosis e intervalos',
  tx_intervencionista: 'Inmunización pasiva',
  seguimiento_hospitalario: 'La oportunidad en el hospital',
  seguimiento_ambulatorio: 'Refuerzos y revacunación',
  pronostico: 'Errores frecuentes',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Los cuatro pasos del esquema',
  criterios_uci: 'Cuándo diferir',
  criterios_tips: 'Cuándo una dosis no cuenta',
  criterios_trasplante: 'Qué se notifica',
  prevencion: 'No perder la oportunidad'
};
export const arbol = {
  root: { title: 'VACUNACIÓN DEL ADULTO', color: '#5a4f8c', target: 'definicion' },
  branches: [
    { title: 'Por edad', sub: 'Tabla 1: lo que toca a todos', color: '#2c5f7c', target: 'complicaciones', leaves: [
      { title: 'Influenza y Tdap', sub: 'Cada año; cada 10 años', color: '#2c5f7c', target: 'complicaciones' },
      { title: 'Neumococo y zóster', sub: 'Desde los 50', color: '#8c3a34', target: 'complicaciones' },
      { title: 'VSR y COVID-19', sub: 'Dosis única; por temporada', color: '#2e6b7a', target: 'complicaciones' },
      { title: 'Hepatitis B', sub: 'Universal de 19 a 59', color: '#8a6a1f', target: 'complicaciones' }
    ] },
    { title: 'Por indicación', sub: 'Rescate y condiciones de riesgo', color: '#7a1f3d', target: 'complicaciones', leaves: [
      { title: 'Triple viral y varicela', sub: 'Evidencia de inmunidad', color: '#7a1f3d', target: 'complicaciones' },
      { title: 'VPH y hepatitis A', sub: 'Hasta los 26; a quien la pida', color: '#5a4f8c', target: 'complicaciones' },
      { title: 'Meningococo, Hib, polio, mpox', sub: 'Asplenia, complemento, riesgo', color: '#6b4f2a', target: 'complicaciones' }
    ] },
    { title: 'Situaciones', sub: 'Lo que cambia el esquema', color: '#8c3a5a', target: 'complicaciones', leaves: [
      { title: 'Embarazo', sub: 'Tdap, VSR; nada vivo', color: '#8c3a5a', target: 'complicaciones' },
      { title: 'Inmunodepresión', sub: 'Sin vivas; CD4 en el VIH', color: '#2c4a6b', target: 'complicaciones' },
      { title: 'Personal de salud', sub: 'La edad no prueba inmunidad', color: '#3f6b6b', target: 'complicaciones' }
    ] },
    { title: 'Reglas', sub: 'Intervalos, precauciones y calculadoras', color: '#5c5c6b', target: 'clasificacion' }
  ]
};
