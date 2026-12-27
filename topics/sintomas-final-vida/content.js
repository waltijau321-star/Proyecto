// topics/sintomas-final-vida/content.js - Manejo del dolor y síntomas al final de la vida.
// Cubre los últimos días o semanas, con cualquier enfermedad. El inicio y ajuste de opioides, el dolor de nervio, la obstrucción
// maligna y la caquexia están en `soporte-sintomas-cancer`. La sedación paliativa y el duelo son entradas propias del temario.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] ESMO 2021, [2] guía de mayores de 65 años 2026, [4] desfibrilador, [5] estertores. Pasajes leídos: [3] y [7].
//   SOLO EL RESUMEN: [6] medicación anticipada.
// Avisos sobre las fuentes:
//   - Estertores: [1] dice que no hay pruebas a favor de los anticolinérgicos ni de aspirar. [3] sí lista butilhioscina y aspiración
//     superficial. Aquí no se dan de rutina: son opcionales y con revisión.
//   - Hidratación: [1] dice que no quita la sed. [7], art. 166 Bis 1, la nombra entre los cuidados básicos. Se individualiza y se anota.
//   - Morfina oral a parenteral: [3] da de 2 a 3 veces. Se muestra el intervalo completo.
//   - La dosis subcutánea para quien nunca tomó opioides NO viene en una fuente: se deriva de la oral ([2], [3]) con esa razón.
//   - Metoclopramida: [1] la pone primero; [3] no la recomienda en personas de edad muy avanzada.
//   - [2] perdió los guiones de algunos intervalos en el texto consultado (midazolam «510 mg» en sangrado masivo).
//     Por eso, la dosis de urgencia se toma de [8]: de 2,5 a 5 mg por vena o de 5 a 10 mg subcutáneos, igual que en `sedacion-paliativa`.
//   - [1] se escribió para cáncer; su uso en otras enfermedades es por extensión.

export const meta = {
  id: 'sintomas-final-vida',
  titulo: 'Manejo del dolor y síntomas al final de la vida',
  accent: '#5a5480'
};

export const definicionText = `<p style="margin:0 0 14px;">El final de la vida son <strong>las últimas semanas o días</strong>. El cuerpo se apaga poco a poco: la persona duerme más, deja de comer y ya no puede tragar.</p>
<p style="margin:0 0 14px;">La meta cambia: ya no es corregir números, sino <strong>que la persona esté cómoda y acompañada</strong>. Se quita lo que no ayuda y se deja listo lo que puede hacer falta.</p>
<p style="margin:0;">Los síntomas de estos días se pueden prever: dolor, falta de aire, confusión, náusea y ruido al respirar. Casi todos se alivian si el plan está escrito antes de que aparezcan.</p>`;
export const definicionCite = [1, 3];

export const bibliografia = [
  'Crawford GB, Dzierzanowski T, Hauser K, Larkin P, Luque-Blanco AI, Murphy I, et al. Care of the adult cancer patient at the end of life: ESMO Clinical Practice Guidelines. ESMO Open. 2021;6(4):100225. doi:10.1016/j.esmoop.2021.100225',
  'Li D, Yang Y, Zhang Y, Yue J, Dong B, Ge M, et al. Guideline for medication management of distressing symptoms in older patients receiving end-of-life palliative care. J Evid Based Med. 2026;19(3):e70160. doi:10.1111/jebm.70160',
  'Consejo de Salubridad General. Guía del Manejo Integral de Cuidados Paliativos. Anexo Único. Diario Oficial de la Federación. México; 14 de agosto de 2018.',
  'Nakazawa M, Suzuki T, Shiga T, Suzuki A, Hagiwara N. Deactivation of implantable cardioverter defibrillator in Japanese patients with end-stage heart failure. J Arrhythm. 2021;37(1):196-202. doi:10.1002/joa3.12465',
  'Davies A, Waghorn M, Skene S. Clinical features of audible upper airway secretions ("death rattle") in patients with cancer in the last days of life. Support Care Cancer. 2024;32(7):423. doi:10.1007/s00520-024-08634-9',
  'Bowers B, Antunes BCP, Etkind S, Hopkins SA, Winterburn I, Kuhn I, et al. Anticipatory prescribing in community end-of-life care: systematic review and narrative synthesis of the evidence since 2017. BMJ Support Palliat Care. 2024;13(e3):e612-e623. doi:10.1136/spcare-2022-004080',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, Título Octavo Bis. Texto consolidado con reformas publicadas hasta el 15 de enero de 2026. México.',
  'Surges SM, Brunsch H, Przyborek M, Jaspers B, Radbruch L. Neue Empfehlungen zur palliativen Sedierung. Schmerz. 2024;38(5):365-373. doi:10.1007/s00482-024-00825-x'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Señales tempranas: más de una semana antes',
      tituloB: 'Señales tardías: suelen indicar 3 días o menos',
      compensada: 'Pasa el día en cama y depende de otros para todo. Come muy poco o nada. Está más dormida. Ya no puede tragar líquidos.',
      descompensada: 'Pupilas que no reaccionan. No se palpa el pulso radial. Orina menos de 100 mL en 12 horas. No puede cerrar los párpados. Respiración de Cheyne-Stokes. Gruñido al respirar.'
    },
    laboratorio: [
      { prueba: 'Creatinina y calcio', utilidad: 'Solo si el resultado cambia el plan: ajustar un opioide o tratar una confusión que todavía puede revertir.' },
      { prueba: 'Glucosa capilar', utilidad: 'Solo si usa insulina o tiene síntomas. Basta con mantenerla entre 90 y 270 mg/dL.' },
      { prueba: 'Laboratorio de rutina', utilidad: 'Suspender en los últimos días. Duele y no cambia lo que se hace.' }
    ],
    no_invasivos: [
      { metodo: 'Señales de los últimos días (calculadora disponible)', interpretacion: 'Las tardías hacen muy probable la muerte en 3 días. Si no están, no se descarta.', cutoff: 'Postración total y pliegue nasolabial caído: 94 % muere en 3 días' },
      { metodo: 'Dolor observado', interpretacion: 'Si no puede hablar: gestos, quejido, tensión, protección de una zona. Repetir después de cada dosis.', cutoff: 'Cualquier gesto de dolor al moverla cuenta' },
      { metodo: 'Vejiga y recto', interpretacion: 'Palpar el vientre, usar ultrasonido de vejiga si hay y hacer tacto rectal. La retención causa dolor y agitación.', cutoff: 'Revisar antes de dar un sedante' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido de vejiga al lado de la cama', hallazgos: 'Vejiga llena en una persona agitada o que no orina. Es rápido y no duele.' },
      { modalidad: 'Radiografía o tomografía', hallazgos: 'Casi nunca hacen falta. Pedirlas solo si el hallazgo lleva a algo que la persona aceptaría y le daría alivio.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Para decidir sirven tres preguntas: <strong>cuánto tiempo parece quedar</strong> (semanas, días u horas), <strong>si el síntoma tiene una causa que valga la pena corregir</strong> y <strong>por qué vía se puede dar el tratamiento</strong>. Con días por delante se corrige lo sencillo, como una vejiga llena. Con horas, se alivia de inmediato.',
    escalas: [
      { nombre: 'Señales de los últimos días (calculadora disponible)', componentes: 'Conciencia · dependencia · deglución · pulso radial · orina · pupilas · párpados · respiración', formula: 'Tempranas: más de una semana antes. Tardías: 3 días o menos.', interpretacion: 'Antes de concluir, buscar una causa reversible: opioide, infección, calcio alto o sangrado.' },
      { nombre: 'Morfina oral a subcutánea (calculadora disponible)', componentes: 'Dosis oral de 24 horas · rescates · riñón · fragilidad', formula: 'Dosis oral de 24 horas entre 3 (más prudente) y entre 2 (más alta).', interpretacion: 'Ejemplo: 60 mg por la boca equivalen a 20 a 30 mg bajo la piel en 24 horas. Rescate: 10 %.' },
      { nombre: 'Agitación: qué revisar antes de sedar (calculadora disponible)', componentes: 'Vejiga · recto · dolor · aire · fármacos · fiebre', formula: 'Primero la causa, luego el ambiente y al final el fármaco.', interpretacion: 'Antipsicótico solo si hay angustia o peligro.' },
      { nombre: 'Revisión de fármacos (calculadora disponible)', componentes: 'Lista actual · capacidad para tragar', formula: 'Suspender lo preventivo, conservar lo que da alivio y cambiar la vía de lo que sigue.', interpretacion: 'El antiepiléptico no se quita sin un reemplazo.' },
      { nombre: 'Falta de aire (calculadora disponible)', componentes: 'Saturación · frecuencia respiratoria · opioide previo · ansiedad', formula: 'Ventilador y postura, después opioide en dosis baja.', interpretacion: 'Oxígeno solo con saturación de 90 % o menos.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Reconocer los últimos días', color: '#5a5480',
      figura: 'senales',
      definicion: 'Darse cuenta a tiempo de que la persona está muriendo permite avisar a la familia, quitar molestias y dejar listo el tratamiento.',
      epidemiologia: 'Los médicos solemos calcular más tiempo del que en realidad queda.',
      clinica: 'Preguntar cómo estaba hace una semana y cómo está hoy. Buscar cama todo el día, sueño, casi no comer y no poder tragar líquidos.',
      criterios_dx: 'Tempranas: menos conciencia, dependencia total y no tragar líquidos. Tardías: sin pulso radial, orina menor de 100 mL en 12 horas, pupilas fijas, párpados que no cierran, Cheyne-Stokes o gruñido.',
      laboratorio: 'La proteína C reactiva alta con albúmina baja indica peor pronóstico, pero no se piden solo para esto en los últimos días.',
      dx_diferencial: 'Exceso de opioide, infección, calcio alto, glucosa baja y sangrado. Pueden parecer agonía y algunos se corrigen.',
      tx_medico: 'Decirlo en equipo y anotarlo. Avisar a la familia ese mismo día. Revisar fármacos, vía y dosis de rescate.',
      criterios_tips: 'No esperar a que estén todas las señales. Su ausencia no descarta que la muerte esté cerca.',
      pronostico: 'Con dependencia total y pliegue nasolabial caído, 94 % muere en 3 días.',
      algoritmo: ['Comparar con hace una semana', 'Buscar señales tempranas y tardías', '¿Hay algo reversible que valga la pena tratar?', 'Acordarlo en equipo', 'Hablar con la familia hoy']
    },
    {
      nombre: 'Hablar con la persona y su familia', color: '#6b4a5a',
      definicion: 'La conversación sobre lo que viene es parte del tratamiento. Lo que más valoran las familias es una comunicación clara.',
      epidemiologia: 'Llegar poco preparado a la muerte y mucha angustia previa se asocian con un duelo más difícil.',
      clinica: 'Qué sabe, cuánto quiere saber, a quién quiere cerca, dónde quiere estar y qué le da más miedo. Algunas personas prefieren no hablarlo.',
      criterios_dx: 'Toda persona en sus últimas semanas. Evaluar por separado las necesidades de la familia. Más riesgo: pareja, depresión previa, poca escolaridad y pobreza.',
      tx_medico: 'Usar palabras claras: «creo que está muriendo y pueden ser días». Explicar que va a dormir más, comer menos y quizá respirar con ruido. Ofrecer apoyo espiritual si lo desea.',
      criterios_tips: 'No decir «ya no hay nada que hacer». Hay mucho que hacer: cambia el objetivo.',
      criterios_trasplante: 'Psicología, trabajo social o apoyo espiritual si la angustia es intensa, hay conflicto o el cuidado ha sido muy largo.',
      pronostico: 'Si hay niños, prepararlos con palabras sencillas y mantener sus rutinas. Lo que más los protege es un adulto que los acompañe a expresar lo que sienten.',
      prevencion: 'Dejar escrito a quién llamar de día y de noche, y qué hacer cuando muera.'
    },
    {
      nombre: 'Ordenar los tratamientos', color: '#4a6b5a',
      figura: 'farmacos',
      definicion: 'Revisar cada fármaco con una pregunta: ¿le da alivio hoy? Lo que previene un problema dentro de años ya no ayuda.',
      criterios_dx: 'Toda persona con pronóstico de semanas o días. Se revisa otra vez cuando deja de tragar.',
      laboratorio: 'Glucosa con meta amplia: de 90 a 270 mg/dL. Suspender los controles que no cambian la conducta.',
      tx_medico: 'Suspender lo preventivo y explicar por qué. Quimioterapia e inmunoterapia no van en las últimas semanas. Radioterapia tampoco en los últimos días.',
      tx_farmacologico: 'Suspender: estatina, antiagregante, omeprazol sin beneficio claro, bisfosfonato y heparina preventiva. Conservar: analgésico y antiepiléptico. Bajar poco a poco: gabapentina, pregabalina y duloxetina.',
      dx_diferencial: 'Suspender de golpe un opioide, un sedante o un antiepiléptico puede causar abstinencia o convulsiones, y parecer agitación terminal.',
      criterios_tips: 'No iniciar corticoide en delirium ni cuando la muerte es inminente. No transfundir por el número: el beneficio en las últimas semanas es limitado.',
      pronostico: 'El antibiótico puede aliviar una infección urinaria. Ayuda menos en la respiratoria.',
      algoritmo: ['Lista completa de fármacos', '¿Alivia hoy?', 'Suspender lo preventivo', 'Cambiar la vía de lo que sigue', 'Explicar cada cambio']
    },
    {
      nombre: 'Desfibrilador implantado', color: '#8c3a3a',
      definicion: 'El desfibrilador puede dar descargas dolorosas mientras la persona muere. La función de descarga se puede apagar sin cirugía.',
      epidemiologia: 'En una serie de 51 personas que murieron por falla cardiaca, 27 % recibió descargas en el último mes. Solo a 24 % se le apagó.',
      clinica: 'Preguntar si tiene un aparato en el pecho y buscarlo debajo de la clavícula. Averiguar si es marcapasos, desfibrilador o ambos.',
      criterios_dx: 'Hablarlo en toda persona con desfibrilador y pronóstico corto, y siempre que se acuerde no reanimar.',
      dx_diferencial: 'Una orden de no reanimar no apaga el aparato: en esa serie, 69 % de quienes tenían la orden lo conservaba activo.',
      tx_medico: 'Explicar que apagarlo evita descargas y que no causa la muerte en ese momento. Decidirlo con la persona o con quien la representa, y anotarlo.',
      tx_intervencionista: 'Cardiología lo reprograma, de preferencia en las 24 horas siguientes a la orden de no reanimar. En una urgencia, un imán sobre el aparato frena las descargas mientras tanto.',
      criterios_uci: 'Descargas repetidas en una persona que está muriendo: poner el imán y llamar a cardiología.',
      prevencion: 'Tocar el tema desde que se coloca el aparato y repetirlo cuando avance la enfermedad.'
    },
    {
      nombre: 'Vía subcutánea', color: '#3d5a73',
      definicion: 'Una aguja pequeña bajo la piel permite dar los fármacos cuando ya no se puede tragar. Es segura, barata y se puede usar en casa.',
      criterios_dx: 'No puede tragar, vomita, está confusa o muy dormida, y no tiene ya una vena útil.',
      clinica: 'Revisar la zona cada día: enrojecimiento, dureza, dolor o fuga. Si aparecen, cambiar de sitio.',
      tx_medico: 'Colocarla en el tronco: debajo de la clavícula o en el abdomen. En brazos y piernas se absorbe peor cuando baja la circulación.',
      tx_intervencionista: 'Infusión continua o dosis por horario. Cubrir con apósito transparente. Suele durar de 3 a 5 días, con un máximo de 7.',
      tx_farmacologico: 'Se usan por esta vía morfina, haloperidol, midazolam y butilhioscina. Rescates: bajo la piel, bajo la lengua o por el recto.',
      dx_diferencial: 'Si el alivio se pierde de repente, revisar primero la aguja, la bomba y la zona antes de subir la dosis.',
      criterios_tips: 'No dar opioides por vía intramuscular. No iniciar ni subir parches: la absorción ya no es confiable. El parche que ya usa puede seguir.',
      pronostico: 'Una infusión tarda horas en hacer efecto. Dar una dosis inicial si el síntoma es intenso.',
      algoritmo: ['¿Puede tragar?', 'Elegir tronco o abdomen', 'Anotar fecha y sitio', 'Dosis por horario y rescates', 'Revisar la zona cada día']
    },
    {
      nombre: 'Medicación anticipada', color: '#4a5a6b',
      definicion: 'Dejar indicado y a la mano, antes de que haga falta, lo necesario para los síntomas más probables.',
      epidemiologia: 'Es una práctica recomendada y da tranquilidad, pero faltan pruebas firmes de su efecto y de las mejores dosis.',
      criterios_dx: 'Pronóstico de días o pocas semanas, sobre todo si está en casa o ya le cuesta tragar.',
      tx_medico: 'Escribir para cada fármaco: para qué síntoma, cuánto, cada cuánto y a quién llamar. Practicar con la familia y con enfermería.',
      tx_farmacologico: 'Cuatro problemas: dolor o falta de aire, morfina. Agitación o náusea, haloperidol. Ansiedad intensa, lorazepam de 0,5 a 1 mg bajo la lengua. Ruido al respirar, butilhioscina, solo en casos elegidos.',
      dx_diferencial: 'Tener los fármacos no significa que toque usarlos. Cada dosis necesita un síntoma y una valoración.',
      criterios_tips: 'No dejar la caja sin explicación. En los estudios, muchas familias la aceptan sin haber entendido para qué es.',
      pronostico: 'Si la persona ya no puede pedir, las dosis «por razón necesaria» no llegan. Es mejor un horario fijo.',
      prevencion: 'Guardar los opioides bajo llave, contar las dosis y entregar lo que sobre.'
    },
    {
      nombre: 'Dolor en los últimos días', color: '#8c3a5a',
      definicion: 'El dolor puede bajar al final, pero también puede haber crisis. El tratamiento sigue hasta el último momento.',
      epidemiologia: 'De 30 a 75 de cada 100 personas tienen dolor en los últimos días.',
      clinica: 'Preguntar si puede contestar. Si no, mirar la cara, el quejido, la tensión y la reacción al moverla.',
      criterios_dx: 'Dolor que la persona refiere o que se observa en reposo o al moverla. Una escala de observación sirve cuando no puede hablar.',
      laboratorio: 'La creatinina solo importa si va a cambiar el opioide. Si casi no orina, actuar como si el riñón fallara.',
      dx_diferencial: 'Vejiga llena, estreñimiento, boca seca, una úlcera por presión o una mala postura. También delirium, que hace gemir sin dolor.',
      tx_medico: 'Tratar lo sencillo: sonda si hay retención, cambio de postura, curación. Dar un rescate antes del baño o de la curación.',
      tx_farmacologico: 'Si ya usa opioide, pasar la dosis de 24 horas a la vía subcutánea y darla por horario. Rescate: cerca de 10 % de la dosis diaria. Si nunca lo usó: morfina oral 5 mg cada 4 horas; 2,5 mg si es frágil.',
      criterios_uci: 'Crisis de dolor: morfina de acción rápida bajo la piel o por vena, y quedarse hasta que ceda.',
      criterios_tips: 'El miedo a acelerar la muerte no debe impedir el opioide que hace falta. Se ajusta según el alivio y el sueño.',
      pronostico: 'Dolor que sube junto con cada aumento de dosis, con sacudidas: sospechar neurotoxicidad y cambiar de opioide.',
      algoritmo: ['Medir u observar', 'Buscar vejiga, recto y piel', 'Rescate ahora', 'Horario fijo', 'Volver a mirar después de cada dosis']
    },
    {
      nombre: 'Riñón que falla y opioides', color: '#6b3a6b',
      definicion: 'Al final de la vida la orina disminuye y los opioides que salen por el riñón se acumulan, aunque la dosis no haya cambiado.',
      clinica: 'Sacudidas musculares, mucho sueño, confusión o alucinaciones en alguien con dosis estable.',
      criterios_dx: 'Poca orina o creatinina que sube, más sueño excesivo, confusión o sacudidas mientras usa morfina.',
      laboratorio: 'No hace falta una creatinina para actuar si la persona casi no orina.',
      dx_diferencial: 'El proceso normal de morir también da sueño. Las sacudidas y las alucinaciones orientan al opioide.',
      tx_medico: 'Revisar si todavía necesita la misma dosis. Contar respiraciones y ver si despierta.',
      tx_farmacologico: 'Bajar la dosis o espaciarla. Fentanilo, metadona y buprenorfina no requieren ajuste por el riñón. La metadona, solo con experiencia.',
      criterios_uci: 'Menos de 8 respiraciones por minuto y no despierta: omitir la dosis y bajar de 25 a 50 %. Naloxona solo si hay depresión respiratoria por opioide, en dosis pequeñas.',
      criterios_tips: 'No dar naloxona a quien solo está dormido por morir: puede regresar todo el dolor.',
      algoritmo: ['¿Orina menos?', 'Buscar sacudidas y confusión', 'Bajar o espaciar', 'Cambiar de opioide si sigue', 'Revisar en cada turno']
    },
    {
      nombre: 'Falta de aire', color: '#3d5a8c',
      definicion: 'Es la sensación de no poder respirar bien. Se trata la sensación, no la cifra de oxígeno.',
      epidemiologia: 'En la última semana la presentan de 70 a 90 de cada 100 personas, según la guía mexicana.',
      clinica: 'Preguntar cuánto le molesta en reposo y al moverse. Si no habla: frecuencia, músculos del cuello y cara de angustia.',
      criterios_dx: 'La persona dice que le falta el aire o se observa esfuerzo con angustia. Una saturación normal no lo descarta.',
      laboratorio: 'Saturación una vez para decidir el oxígeno. Después, vigilar la comodidad.',
      dx_diferencial: 'Derrame, líquido en el pulmón, infección, broncoespasmo o ansiedad. Tratar solo lo que dé alivio pronto. Los estertores no son falta de aire.',
      tx_medico: 'Sentarla, abrir la ventana, ventilador dirigido a la cara y alguien al lado. Hablar con calma.',
      tx_farmacologico: 'Morfina oral 2,5 mg cada 4 horas si no usa opioide. Si ya lo usa, subir la dosis de 25 a 50 %. Con ansiedad que persiste: lorazepam de 0,5 a 1 mg bajo la lengua.',
      criterios_uci: 'Sofocación súbita: ver la ficha de urgencias. Menos de 8 respiraciones por minuto: omitir la dosis siguiente.',
      criterios_tips: 'No dar oxígeno si la saturación es mayor de 90 %. No nebulizar opioides. La benzodiacepina no es la primera opción.',
      pronostico: 'Revisar a las 4 y a las 24 horas de la primera dosis: respiraciones, sueño y alivio.',
      algoritmo: ['Ventilador, postura y compañía', '¿Causa sencilla?', 'Opioide en dosis baja', 'Lorazepam si hay ansiedad', 'Si nada alivia, valorar sedación']
    },
    {
      nombre: 'Estertores', color: '#3d6b6b',
      definicion: 'Es el ruido del aire al pasar por saliva o moco que la persona ya no puede tragar ni toser.',
      epidemiologia: 'Suelen empezar de 11 a 28 horas antes de morir. En un estudio, 54,5 % los tuvo en algún momento y muchos episodios cedieron solos en menos de 4 horas.',
      clinica: 'Mirar la cara: casi siempre está inconsciente y tranquila. Quien sufre es la familia, que piensa que se ahoga.',
      criterios_dx: 'Gorgoteo o ronquido húmedo con cada respiración en una persona muy dormida, sin angustia.',
      dx_diferencial: 'Edema pulmonar, infección o falta de aire. Si hay esfuerzo o cara de angustia, tratar eso.',
      tx_medico: 'Explicarlo antes de que ocurra: «el ruido molesta más a quien lo oye». Ponerla de lado o semisentada, limpiar la boca y evitar el exceso de líquidos.',
      tx_farmacologico: 'No se dan anticolinérgicos de rutina: no han demostrado ser mejores que el placebo. Si la familia sufre mucho, se puede probar butilhioscina de 10 a 20 mg cada 8 horas y retirarla si no ayuda.',
      criterios_tips: 'No aspirar la garganta profunda: molesta y puede aumentar las secreciones. No iniciar antibiótico por el ruido.',
      pronostico: 'La butilhioscina no quita el moco que ya está. Puede secar la boca, retener orina y causar confusión.',
      algoritmo: ['¿Hay angustia o solo ruido?', 'Explicar a la familia', 'De lado', 'Menos líquidos', 'Fármaco solo como prueba, con revisión']
    },
    {
      nombre: 'Confusión y agitación', color: '#6b3d5a',
      figura: 'agitacion',
      definicion: 'El delirium es un cambio rápido de la atención y la conciencia, que sube y baja durante el día. Puede ser con agitación o con sueño.',
      epidemiologia: 'Cerca de 90 de cada 100 personas lo tienen en los últimos días.',
      clinica: 'Se quita la ropa, quiere levantarse, no reconoce, ve cosas. O está callada y no sigue la conversación.',
      criterios_dx: 'Inicio en horas o días, atención que falla y curso que fluctúa. Preguntar a la familia: «¿la nota distinta?».',
      laboratorio: 'Calcio, sodio o glucosa solo si tratarlos cabe en los objetivos y en el tiempo que queda.',
      dx_diferencial: 'Vejiga llena, heces retenidas, dolor, falta de aire, opioide acumulado, abstinencia, corticoide y fiebre.',
      tx_medico: 'Corregir lo sencillo. Luz de día, noche tranquila, lentes y audífonos, una voz conocida. No amarrar.',
      tx_farmacologico: 'Antipsicótico en dosis baja solo si hay angustia o peligro: haloperidol, u olanzapina. Si sigue la agitación, se puede añadir lorazepam de 0,5 a 1 mg cada 4 a 6 horas.',
      criterios_uci: 'Agitación intensa que no cede: pedir ayuda a paliativos hoy. Puede necesitar sedación proporcional.',
      criterios_tips: 'No empezar con una benzodiacepina sola: puede empeorar la confusión. No dar haloperidol en Parkinson.',
      pronostico: 'En un ensayo con 247 personas, los cuidados con placebo dieron mejor resultado que el haloperidol o la risperidona.',
      algoritmo: ['Vejiga y recto', 'Dolor y aire', 'Fármacos', 'Ambiente y familia', 'Antipsicótico si hay angustia', 'Lorazepam añadido si no cede']
    },
    {
      nombre: 'Náusea y vómito', color: '#6b6b2e',
      definicion: 'La causa orienta el fármaco. En los últimos días se elige el más sencillo y por una vía que funcione.',
      clinica: 'Cuándo empezó, qué vomita, si evacúa y pasa gas, y qué fármaco es nuevo.',
      criterios_dx: 'Náusea, arcadas o vómito que molestan. Vientre distendido sin gases ni heces: pensar en obstrucción.',
      laboratorio: 'Calcio, sodio y creatinina solo si va a tratarse el resultado.',
      dx_diferencial: 'Opioide reciente, estreñimiento, calcio alto, falla renal, presión alta en el cráneo, obstrucción y ansiedad.',
      tx_medico: 'Sorbos, comida a gusto, sin olores fuertes. Boca limpia después de vomitar.',
      tx_farmacologico: 'Metoclopramida de 5 a 10 mg, 3 a 4 veces al día. Otra opción: haloperidol de 1 a 2 mg al día, u olanzapina de 2,5 a 5 mg al día. Con obstrucción maligna: octreótida 300 µg al día y haloperidol.',
      criterios_uci: 'Vómito con sangre abundante o de aspecto fecal que no cede: aliviar hoy y avisar a paliativos.',
      criterios_tips: 'No dar metoclopramida si la obstrucción es completa. En edad muy avanzada, vigilar rigidez y movimientos anormales.',
      pronostico: 'La sonda nasogástrica es molesta: solo por poco tiempo y si el vómito no cede.'
    },
    {
      nombre: 'Boca, sed e hidratación', color: '#2e6b7a',
      definicion: 'Dejar de comer y beber forma parte de morir. La sed se alivia sobre todo con el cuidado de la boca.',
      epidemiologia: 'De 80 a 90 de cada 100 personas tienen algún problema en la boca.',
      clinica: 'Mirar labios, lengua y encías. Preguntar si tiene sed o hambre. Preguntar a la familia qué significa para ella que no coma.',
      criterios_dx: 'Boca seca, costras, placas blancas, dolor o mal aliento. Revisar en cada turno.',
      dx_diferencial: 'Candida, heridas, oxígeno por mascarilla y anticolinérgicos, que resecan.',
      tx_medico: 'Limpiar y humedecer la boca al menos 3 veces al día. Bálsamo en los labios. Si puede tragar, sorbos y lo que le guste, sin obligar.',
      criterios_tips: 'No poner sonda ni gastrostomía para alimentar en estos días. La nutrición artificial no se inicia en las últimas semanas.',
      criterios_trasplante: 'Desacuerdo entre la familia y el equipo sobre los líquidos: comité de bioética o paliativos.',
      pronostico: 'El suero no quita la sed y puede aumentar edema, ascitis y secreciones. La ley mexicana incluye la hidratación entre los cuidados básicos: decidir caso por caso, con la persona o su familia, y anotar la razón.',
      algoritmo: ['Mirar la boca', 'Humedecer y limpiar', 'Ofrecer sorbos si traga', 'Hablar del suero: qué ayuda y qué no', 'Anotar lo acordado']
    },
    {
      nombre: 'Orina, heces y piel', color: '#6b4a2e',
      definicion: 'Una vejiga llena, un tapón de heces o una úlcera causan dolor y agitación. Se resuelven al lado de la cama.',
      epidemiologia: 'El estreñimiento afecta de 50 a 95 de cada 100 personas en cuidados paliativos.',
      clinica: 'Última orina y última evacuación. Palpar arriba del pubis. Ver talones, sacro y caderas al cambiarla de postura.',
      criterios_dx: 'Retención: vejiga palpable o llena en el ultrasonido. Tapón: heces duras en el tacto rectal. La diarrea líquida puede ser heces que rebosan.',
      dx_diferencial: 'Orinar poco porque el riñón se apaga es normal: la vejiga está vacía y no hace falta sonda.',
      tx_medico: 'Cambios de postura con calma y rescate previo. Colchón adecuado, piel seca y curación que no se pegue.',
      tx_farmacologico: 'Con opioide y si puede tragar: polietilenglicol de 10 a 30 g al día o bisacodilo 10 mg al día. Suspender los laxantes orales cuando ya no traga.',
      tx_intervencionista: 'Sonda vesical si hay retención. Vaciar el recto solo si le causa molestia, con analgesia antes.',
      criterios_tips: 'No perseguir una evacuación diaria en las últimas horas. No mover por horario si cada cambio duele y la muerte es inminente.'
    },
    {
      nombre: 'Fiebre, ansiedad y tristeza', color: '#8a6a2e',
      definicion: 'Son molestias frecuentes que se pasan por alto cuando la atención se va al dolor.',
      clinica: 'Preguntar: «¿qué es lo que más le preocupa?». Tocar la frente, ver si suda o tiembla.',
      criterios_dx: 'Se tratan si molestan a la persona. La fiebre sin molestia no necesita tratamiento.',
      dx_diferencial: 'La inquietud puede ser dolor, falta de aire o delirium. La tristeza esperable no es siempre depresión.',
      tx_medico: 'Paño fresco, ropa ligera. Compañía, silencio o música, según lo que quiera. Apoyo espiritual si lo pide.',
      tx_farmacologico: 'Fiebre que molesta: paracetamol de 325 a 500 mg cada 4 a 6 horas, máximo 2 g al día. Ansiedad intensa: lorazepam de 0,5 a 1 mg. Depresión con semanas de vida: metilfenidato en dosis baja, con un especialista.',
      criterios_uci: 'Ideas de suicidio o petición de morir: sentarse, escuchar qué hay detrás y pedir ayuda el mismo día.',
      criterios_tips: 'No iniciar un antidepresivo habitual si quedan días o pocas semanas: no alcanza a hacer efecto.'
    },
    {
      nombre: 'Urgencias: sangrado, sofocación y convulsiones', color: '#8c2e3a',
      definicion: 'Son poco comunes, pero asustan mucho. Si hay riesgo, el plan se escribe antes y se explica a quien cuida.',
      clinica: 'Avisan: sangrados pequeños previos, un tumor en el cuello, ruido agudo al inspirar, tumor o metástasis en el cerebro.',
      criterios_dx: 'Sangrado masivo que pone en peligro la vida. Obstrucción súbita de la vía aérea. Convulsión que no se detiene o que se repite sin despertar.',
      dx_diferencial: 'Sacudidas por opioide acumulado: son breves, sin pérdida de la conciencia de inicio súbito.',
      tx_medico: 'Quedarse y hablar con calma. Sangrado: toallas oscuras, acostarla sobre el lado que sangra y presionar si es visible. Sofocación: sentarla, ventilador y revisar la traqueostomía.',
      tx_farmacologico: 'Sangrado masivo con angustia: midazolam de 2,5 a 5 mg por vena, o de 5 a 10 mg subcutáneos. Si no descansa, repetir la mitad a los 5 minutos por vena, o a los 20 si es subcutáneo. Convulsión: midazolam o diazepam. Sofocación: morfina y sedación.',
      criterios_uci: 'Las tres necesitan alivio en minutos. La sedación de urgencia es válida aquí.',
      criterios_tips: 'No dejarla sola para buscar equipo. En el sangrado terminal no hace falta tomar signos vitales.',
      prevencion: 'Dosis preparada, toallas oscuras y teléfono a la mano. Conservar el antiepiléptico o cambiarlo por midazolam bajo la piel.',
      algoritmo: ['Quedarse con la persona', 'Medidas sencillas', 'Midazolam', 'Llamar al equipo', 'Hablar después con la familia']
    },
    {
      nombre: 'Síntoma que no cede', color: '#5a3d6b',
      definicion: 'Un síntoma es refractario cuando ya no hay un tratamiento que lo alivie de forma aceptable. Es distinto de un síntoma difícil.',
      epidemiologia: 'El delirium, la falta de aire, la angustia y el dolor son los motivos más comunes de sedación.',
      criterios_dx: 'Basta una de tres: lo que queda no aliviaría lo suficiente, no aliviaría a tiempo o causaría efectos intolerables.',
      dx_diferencial: 'Difícil, no refractario: dosis baja, horario saltado, aguja tapada, vejiga llena o causa sin buscar.',
      tx_medico: 'Revisar el plan completo con alguien más. Llamar a cuidados paliativos. Hablar con la persona o con quien la representa sobre las opciones.',
      criterios_uci: 'Sufrimiento intenso con muerte cercana: la decisión no puede esperar al día siguiente.',
      criterios_tips: 'No subir la morfina para dormir a la persona: alivia dolor y falta de aire, pero no es un sedante.',
      criterios_trasplante: 'Equipo de cuidados paliativos en todos los casos, aunque sea por teléfono.',
      pronostico: 'La sedación paliativa baja la conciencia lo necesario para aliviar. En estudios de cohorte no se asoció con acortar la vida.',
      algoritmo: ['Repasar causa, dosis y vía', 'Pedir otra opinión', '¿Cumple una de las tres condiciones?', 'Acordar con la persona o la familia', 'Sedación proporcional con el equipo']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La visita sigue siendo diaria, aunque ya no haya estudios. Se mira a la persona, no al monitor.',
    parametros: [
      'Dolor, falta de aire, agitación y náusea en cada turno',
      'Rescates usados en 24 horas y si aliviaron',
      'Boca, vejiga, recto y piel',
      'Sitio de la aguja y funcionamiento de la bomba',
      'Sacudidas, sueño excesivo y respiraciones si usa opioide',
      'Cómo están la familia y quien cuida'
    ],
    criterios_uci_general: 'Son urgentes el dolor o la falta de aire sin control, la agitación intensa, el sangrado y las convulsiones. La respuesta es aliviar en minutos, no trasladar a terapia intensiva.',
    criterios_tips_general: 'Suspender alarmas, tomas de muestras y signos vitales de rutina si no cambian lo que se hace. Explicarlo a la familia para que no lo viva como abandono.',
    criterios_trasplante_general: 'Cuidados paliativos si hay síntomas difíciles, conflicto familiar o duda sobre sedación. Si quiere morir en casa: equipo, fármacos y teléfono antes del alta.',
    prevencion: '<strong>Después de la muerte:</strong> quedarse unos minutos, permitir la despedida y los ritos, explicar los trámites y preguntar por quién preocupa más. <strong>Dar información sobre el duelo a todos</strong> y buscar de nuevo a quienes tienen más riesgo.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [1]: "Late signs increasing likelihood of death within 3 days include non-reactive pupils, pulselessness of the radial artery..."
  'Reconocer los últimos días': { epidemiologia: [1], criterios_dx: [1], laboratorio: [1], criterios_tips: [1], pronostico: [1] },
  'Hablar con la persona y su familia': { definicion: [1], epidemiologia: [1], criterios_dx: [1], pronostico: [1] },
  // [1]: "Preventive medications, e.g. lipid-lowering agents, antiplatelet agents and proton pump inhibitors with limited benefit at EoL should be discontinued."
  'Ordenar los tratamientos': { criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1] },
  'Desfibrilador implantado': { epidemiologia: [4], criterios_dx: [4], dx_diferencial: [4], tx_intervencionista: [4], prevencion: [4] },
  // [1]: "Leaving an s.c. cannula in situ for a maximum of 7 days (usually 3-5 days)..."; [3]: "Los opioides intramusculares están proscritos".
  'Vía subcutánea': { definicion: [1], criterios_dx: [1, 3], tx_medico: [1], tx_intervencionista: [1], tx_farmacologico: [1, 3], criterios_tips: [1, 3] },
  'Medicación anticipada': { epidemiologia: [6], criterios_dx: [6], tx_farmacologico: [2, 3], criterios_tips: [6], pronostico: [1] },
  'Dolor en los últimos días': { epidemiologia: [1], criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [1, 2, 3], criterios_uci: [1], criterios_tips: [1] },
  // [1]: "Opioids and their metabolites, excreted renally, may accumulate, causing confusion, drowsiness and hallucinations."
  'Riñón que falla y opioides': { definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_uci: [2, 3] },
  // [2], rec. 10: "An initial dose of 2.5 mg every 4 h may be considered"; rec. 16: oxígeno con saturación de 90 % o menos.
  'Falta de aire': { epidemiologia: [3], criterios_dx: [1], laboratorio: [2], tx_medico: [2, 3], tx_farmacologico: [1, 2], criterios_tips: [1, 2], pronostico: [2] },
  // [1]: "The use of antisecretory medication is controversial..."; [5] cita la revisión Cochrane: ninguna intervención superó al placebo.
  'Estertores': { epidemiologia: [1, 5], criterios_dx: [1, 5], tx_medico: [1, 3], tx_farmacologico: [1, 3, 5], criterios_tips: [1, 3], pronostico: [1, 5] },
  // [2], rec. 52 y 55: antipsicótico si hay angustia o riesgo; haloperidol más lorazepam de 0,5 a 1 mg cada 4 a 6 horas.
  'Confusión y agitación': { epidemiologia: [1], criterios_dx: [1, 3], laboratorio: [3], dx_diferencial: [1, 3], tx_medico: [2, 3], tx_farmacologico: [1, 2], criterios_tips: [2, 3], pronostico: [2] },
  'Náusea y vómito': { criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1, 2], criterios_tips: [1, 3], pronostico: [1] },
  'Boca, sed e hidratación': { definicion: [1], epidemiologia: [3], criterios_dx: [3], tx_medico: [1, 3], criterios_tips: [1], pronostico: [1, 7] },
  'Orina, heces y piel': { definicion: [1, 3], epidemiologia: [3], criterios_dx: [3], tx_farmacologico: [2, 3] },
  'Fiebre, ansiedad y tristeza': { criterios_dx: [2], tx_farmacologico: [2], criterios_tips: [3] },
  // [3], 3.12: paños oscuros, no tomar signos vitales, acostar sobre el lado que sangra. [8], tabla 1: bolo y repetición de midazolam.
  'Urgencias: sangrado, sofocación y convulsiones': { criterios_dx: [3], tx_medico: [3], tx_farmacologico: [3, 8], criterios_uci: [1, 3], criterios_tips: [3], prevencion: [1] },
  // [1]: "(i) not adequately relieve distress, (ii) not provide relief in an appropriate time frame or (iii) be associated with intolerable toxicity".
  'Síntoma que no cede': { epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] }
};

export const estigmasTitulo = 'Frases que cambian el plan';
export const estigmas = [
  { s: '«Se está ahogando, hagan algo»', p: 'Estertores', desc: 'Mirar la cara junto con la familia. Si está tranquila, explicar que ella no lo siente, ponerla de lado y quedarse unos minutos.' },
  { s: '«Se va a morir de hambre y de sed»', p: 'Dejar de comer', desc: 'El cuerpo ya no pide comida ni puede usarla. Enseñar a humedecer la boca: es una forma de cuidar que sí alivia.' },
  { s: '«Si le ponen morfina se muere»', p: 'Miedo al opioide', desc: 'Se da por el dolor o la falta de aire, en dosis bajas y con revisión. Lo que causa la muerte es la enfermedad.' },
  { s: '«Lleva toda la noche queriendo levantarse»', p: 'Agitación', desc: 'Palpar la vejiga y revisar el recto antes de dar un sedante.' },
  { s: '«Le está brincando todo el cuerpo»', p: 'Opioide acumulado', desc: 'Sacudidas con poca orina: bajar o espaciar la morfina, o cambiarla.' },
  { s: '«Ya firmamos que no lo reanimen»', p: 'Desfibrilador activo', desc: 'La orden no apaga el aparato. Preguntar si tiene uno y llamar a cardiología.' }
];

export const escalaRefs = {
  'Señales de los últimos días (calculadora disponible)': [1],
  'Morfina oral a subcutánea (calculadora disponible)': [1, 3],
  'Agitación: qué revisar antes de sedar (calculadora disponible)': [1, 2, 3],
  'Revisión de fármacos (calculadora disponible)': [1],
  'Falta de aire (calculadora disponible)': [1, 2]
};
export const escalaCalc = {
  'Señales de los últimos días (calculadora disponible)': 'ultimosDias',
  'Morfina oral a subcutánea (calculadora disponible)': 'morfinaSubcutanea',
  'Agitación: qué revisar antes de sedar (calculadora disponible)': 'agitacionFinal',
  'Revisión de fármacos (calculadora disponible)': 'farmacosFinal',
  'Falta de aire (calculadora disponible)': 'aireFinal'
};

export const compGroups = [
  { title: 'Preparar', items: ['Reconocer los últimos días', 'Hablar con la persona y su familia', 'Ordenar los tratamientos', 'Desfibrilador implantado', 'Vía subcutánea', 'Medicación anticipada'] },
  { title: 'Dolor y opioides', items: ['Dolor en los últimos días', 'Riñón que falla y opioides'] },
  { title: 'Respiración y mente', items: ['Falta de aire', 'Estertores', 'Confusión y agitación', 'Fiebre, ansiedad y tristeza'] },
  { title: 'Cuidados del cuerpo', items: ['Náusea y vómito', 'Boca, sed e hidratación', 'Orina, heces y piel'] },
  { title: 'Cuando no basta', items: ['Urgencias: sangrado, sofocación y convulsiones', 'Síntoma que no cede'] }
];

export const complicacionesIntro = 'Diecisiete fichas para los últimos días, con cualquier enfermedad. Cómo iniciar y rotar opioides, el dolor de nervio y la obstrucción maligna se explican en el tema de cuidados de soporte en cáncer.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce o a quién se aplica',
  laboratorio: 'Laboratorio y mediciones',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Aquí el diagnóstico es reconocer que la persona está muriendo y qué le molesta hoy. Se hace mirando, tocando y preguntando. Un estudio se pide solo si puede llevar a un alivio.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Valoración' },
  { id: 'clasificacion', label: 'Escalas y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia y familia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Persona en sus últimos días', color: '#5a5480', target: 'definicion' },
  branches: [
    { title: 'Preparar', sub: 'Antes de la crisis', color: '#4a6b5a', target: 'complicaciones', leaves: [
      { title: 'Reconocer', sub: 'Señales tempranas y tardías', color: '#5a5480', target: 'diagnostico' },
      { title: 'Ordenar', sub: 'Quitar lo que no alivia', color: '#4a6b5a', target: 'clasificacion' },
      { title: 'Vía', sub: 'Subcutánea en el tronco', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Aliviar', sub: 'Causa sencilla primero', color: '#8c3a5a', target: 'complicaciones', leaves: [
      { title: 'Dolor', sub: 'Opioide por horario', color: '#8c3a5a', target: 'clasificacion' },
      { title: 'Falta de aire', sub: 'Ventilador y opioide', color: '#3d5a8c', target: 'clasificacion' },
      { title: 'Agitación', sub: 'Vejiga, recto, fármacos', color: '#6b3d5a', target: 'clasificacion' }
    ] },
    { title: 'Acompañar', sub: 'Persona y familia', color: '#6b4a5a', target: 'seguimiento', leaves: [
      { title: 'Estertores', sub: 'Explicar y poner de lado', color: '#3d6b6b', target: 'complicaciones' },
      { title: 'Sed', sub: 'Cuidar la boca', color: '#2e6b7a', target: 'complicaciones' },
      { title: 'Si no cede', sub: 'Paliativos y sedación', color: '#5a3d6b', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1], no_invasivos: [1, 3], imagen: [1] };
export const clasificacionCite = [1, 3];
export const seguimientoCite = [1, 3];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const lineas = (y, xs, x = 22) => xs.map((t, i) => `<text x="${x}" y="${y + i * 20}" font-size="13.5" fill="var(--ink)">${t}</text>`).join('');
const marco = (x, y, w, h, t, color, xs) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="${w}" height="5" rx="2" fill="${color}"/>
  <text x="${x + 14}" y="${y + 28}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  ${lineas(y + 52, xs, x + 14)}`;

export const figuras = {
  'senales': {
    titulo: 'Dos grupos de señales',
    fuente: 'ESMO 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="sv-title sv-desc">
      <title id="sv-title">Señales tempranas y tardías de que la muerte se acerca</title>
      <desc id="sv-desc">Tempranas, más de una semana antes: duerme más, está en cama todo el día y no traga líquidos. Tardías, tres días o menos: sin pulso radial, orina menor de 100 mililitros en 12 horas, pupilas fijas, párpados que no cierran, Cheyne-Stokes y gruñido.</desc>
      ${marco(6, 6, 228, 178, 'Más de una semana', AMBAR, ['Duerme más', 'En cama todo el día', 'Depende de otros para todo', 'Come muy poco', 'No traga líquidos'])}
      ${marco(246, 6, 228, 178, 'Tres días o menos', ROJO, ['Sin pulso radial', 'Orina &lt;100 mL en 12 horas', 'Pupilas fijas', 'Párpados que no cierran', 'Cheyne-Stokes', 'Gruñido al respirar'])}
      <text x="8" y="208" font-size="13.5" fill="var(--ink)">Que falten señales no descarta que la muerte esté cerca.</text>
      <text x="8" y="227" font-size="13.5" fill="var(--ink)">Antes de concluir, buscar una causa que se corrija.</text>
    </svg>`
  },
  'farmacos': {
    titulo: 'Tres destinos para cada fármaco',
    fuente: 'ESMO 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 204" role="img" aria-labelledby="fv-title fv-desc">
      <title id="fv-title">Qué hacer con cada fármaco al final de la vida</title>
      <desc id="fv-desc">Suspender: estatina, antiagregante, bisfosfonato y heparina preventiva. Bajar poco a poco: gabapentina, pregabalina y duloxetina. Conservar por otra vía: opioide y antiepiléptico.</desc>
      ${caja(6, 58, 'Suspender', 'Estatina, antiagregante, bisfosfonato, heparina preventiva', ROJO)}
      ${caja(72, 58, 'Bajar poco a poco', 'Gabapentina, pregabalina, duloxetina', AMBAR)}
      ${caja(138, 58, 'Conservar, por otra vía si no traga', 'Opioide y antiepiléptico', VERDE)}
    </svg>`
  },
  'agitacion': {
    titulo: 'Agitación: el orden importa',
    fuente: 'ESMO 2021, guía para mayores de 65 años 2026 y guía mexicana 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="av-title av-desc">
      <title id="av-title">Pasos ante la agitación en los últimos días</title>
      <desc id="av-desc">Uno: vejiga, recto, dolor y falta de aire. Dos: fármacos, sobre todo opioide acumulado. Tres: luz, calma y una voz conocida. Cuatro: antipsicótico en dosis baja si hay angustia o peligro, y lorazepam añadido si no cede.</desc>
      ${caja(6, 58, '1. Buscar lo sencillo', 'Vejiga, recto, dolor y falta de aire', VERDE)}
      ${caja(72, 58, '2. Revisar los fármacos', 'Opioide acumulado, corticoide, abstinencia', AZUL)}
      ${caja(138, 58, '3. Cuidar el ambiente', 'Luz de día, calma y una voz conocida', AZUL)}
      ${caja(204, 58, '4. Fármaco si hay angustia o peligro', 'Haloperidol en dosis baja; lorazepam añadido si no cede', ROJO)}
    </svg>`
  }
};
