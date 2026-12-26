// topics/rinitis-alergica/content.js - Rinitis alérgica: reconocerla, clasificarla y tratarla; lo que se le parece.
// El asma está en `asma`; el eccema, en `eccemas`; la vasculitis con costras nasales, en `vasculitis-sistemicas`; la poliposis con aspirina, en `asma`.
// Fuentes (los números son los de bibliografia[]), todas leídas en texto completo:
//   [1] y [2] ARIA-EAACI 2024-2025, partes I (nasal) y II (oral y ocular). [3] Parámetro de Estados Unidos 2020 (en Bibliografia/).
//   [4] y [5] guía coreana 2023, partes 1 y 2. [6] revisión para medicina familiar. [7] EAACI, inmunoterapia.
//   [8] rinitis medicamentosa. [9] y [10] fichas técnicas vigentes en DailyMed: de ahí salen las dosis.
// Donde las fuentes no coinciden:
//   - Combinación nasal: [1] la sugiere sobre el corticoide solo; [4], cuando el corticoide no basta. Aquí: si es intensa o si el corticoide no basta.
//   - Descongestivo con corticoide nasal: [3] lo acepta hasta 4 semanas si no cede; [1] sugiere no hacerlo, salvo menos de 5 días al inicio. Aquí se sigue [1].
//   - Montelukast en rinitis con asma: [4] lo sugiere; [1], [2] y [3] lo dejan para quien no se controla con lo demás. Aquí se sigue a [2] y [3].
//   - Desloratadina en riñón o hígado: [2] no pide ajuste; la ficha técnica [10] sí. Aquí se sigue la ficha.
//   - Epinastina, ketotifeno y otras gotas no se dosifican aquí: las fuentes leídas no traen dosis.

export const meta = {
  id: 'rinitis-alergica',
  titulo: 'Rinitis alérgica',
  accent: '#3f6a63'
};

export const definicionText = `<p style="margin:0 0 14px;">Es la inflamación de la nariz por un alérgeno que se respira, mediada por <strong>IgE</strong>. Da <strong>comezón, estornudos, agua por la nariz y nariz tapada</strong>, muchas veces con ojos rojos y llorosos.</p>
<p style="margin:0 0 14px;">No es grave, pero quita sueño, concentración y trabajo. Además, <strong>la mayoría de las personas con asma la tiene</strong>: en toda rinitis hay que preguntar por asma, y al revés.</p>
<p style="margin:0;">El tratamiento más eficaz es el <strong>corticoide nasal, bien aplicado y a diario</strong>. Antes de decir que falló, hay que ver cómo se lo pone.</p>`;
export const definicionCite = [1, 3, 4];

export const bibliografia = [
  'Sousa-Pinto B, Bousquet J, Vieira RJ, Schünemann HJ, Zuberbier T, Bognanni A, et al. Allergic Rhinitis and Its Impact on Asthma (ARIA)-EAACI guidelines - 2024-2025 revision: part I - guidelines on intranasal treatments. Allergy. 2026;81(4):954-976. doi:10.1111/all.70131',
  'Vieira RJ, Sousa-Pinto B, Bousquet J, Schünemann HJ, Zuberbier T, Bognanni A, et al. Allergic Rhinitis and Its Impact on Asthma (ARIA)-EAACI guidelines - 2024-2025 revision: part II - guidelines on oral and ocular treatments. Allergy. 2026;81(6):1947-1970. doi:10.1111/all.70305',
  'Dykewicz MS, Wallace DV, Amrol DJ, Baroody FM, Bernstein JA, Craig TJ, et al. Rhinitis 2020: a practice parameter update. J Allergy Clin Immunol. 2020;146(4):721-767. doi:10.1016/j.jaci.2020.07.007',
  'Yang SI, Lee IH, Kim M, Ryu G, Kang SY, Kim MA, et al. KAAACI allergic rhinitis guidelines: part 1. Update in pharmacotherapy. Allergy Asthma Immunol Res. 2023;15(1):19-31. doi:10.4168/aair.2023.15.1.19',
  'Park DY, Lee YJ, Kim DK, Kim SW, Yang HJ, Kim DH, et al. KAAACI allergic rhinitis guidelines: part 2. Update in non-pharmacological management. Allergy Asthma Immunol Res. 2023;15(2):145-159. doi:10.4168/aair.2023.15.2.145',
  'Jangan A, Mughal Z, Ahmad A, Simmons M, Sheikh A, Mughal F. Assessment and management of allergic rhinitis: a review and evidence-informed approach for family medicine. J Gen Fam Med. 2024;25(6):305-308. doi:10.1002/jgf2.720',
  'Alvaro-Lozano M, Akdis CA, Akdis M, Alviani C, Angier E, Arasi S, et al. EAACI Allergen Immunotherapy User\'s Guide. Pediatr Allergy Immunol. 2020;31(Suppl 25):1-101. doi:10.1111/pai.13189',
  'Stinson RJ, Sadofsky LR. Part II - imidazolines and rhinitis medicamentosa: how can we tackle the rebound dilemma? Front Pharmacol. 2025;16:1655254. doi:10.3389/fphar.2025.1655254',
  'National Library of Medicine. DailyMed: prescribing and drug facts labels for nasal fluticasone propionate, fluticasone furoate, mometasone, budesonide, azelastine, azelastine-fluticasone, ipratropium 0.03% and oxymetazoline. Consulted 25 Dec 2026. https://dailymed.nlm.nih.gov',
  'National Library of Medicine. DailyMed: prescribing and drug facts labels for oral cetirizine, levocetirizine, loratadine, desloratadine, fexofenadine and montelukast. Consulted 25 Dec 2026. https://dailymed.nlm.nih.gov'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que orienta a alergia',
      tituloB: 'Lo que hace dudar',
      compensada: 'Comezón de nariz, ojos o paladar. Estornudos en salva. Agua transparente por los dos lados. Empieza a los minutos de la exposición o se repite en la misma época. Eccema, asma o familia con alergia.',
      descompensada: 'Un solo lado. Sangre o costras. Dolor de cara. Pérdida del olfato. Agua transparente por un lado que sale al inclinarse. Bulto, ojo desplazado o visión doble. Ninguno de estos es típico de la alergia.'
    },
    laboratorio: [
      { prueba: 'IgE específica en sangre a alérgenos del aire', utilidad: 'Confirma la causa cuando la historia es compatible. Útil si no se puede suspender el antihistamínico o la piel está dañada.' },
      { prueba: 'Pruebas a alimentos', utilidad: 'No pedirlas en el estudio de rutina: la alergia a alimentos no da rinitis aislada.' },
      { prueba: 'Beta-2 transferrina en el líquido nasal', utilidad: 'Si sale agua por un solo lado, sobre todo tras un golpe o una cirugía. Positiva: es líquido cefalorraquídeo.' }
    ],
    no_invasivos: [
      { metodo: 'Prueba cutánea por punción', interpretacion: 'Con extractos de alérgenos del aire. Sensibilidad cercana a 85 % y especificidad a 77 %.', cutoff: 'Vale solo si concuerda con la historia' },
      { metodo: 'Escala visual del 0 al 10', interpretacion: '«En conjunto, ¿cuánto le molestan hoy sus síntomas?». Sirve para la gravedad y para ver el avance.', cutoff: '5 o más: moderada a grave' },
      { metodo: 'Clase ARIA (calculadora disponible)', interpretacion: 'Días por semana, semanas seguidas e impacto en la vida.', cutoff: '4 días y 4 semanas: persistente' }
    ],
    imagen: [
      { modalidad: 'Ninguna de rutina', hallazgos: 'La radiografía y la tomografía no sirven para diagnosticar rinitis alérgica.' },
      { modalidad: 'Endoscopia nasal', hallazgos: 'Si hay señales de alarma, si se sospechan pólipos o si no responde al tratamiento bien aplicado.' },
      { modalidad: 'Tomografía de senos paranasales', hallazgos: 'Para sinusitis crónica, pólipos o tumor. No en un catarro: muchos adultos sanos la tienen alterada durante un resfriado.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se hacen dos preguntas. ¿Con qué frecuencia? <strong>Intermitente</strong> o <strong>persistente</strong>. ¿Cuánto afecta? <strong>Leve</strong> o <strong>moderada a grave</strong>. También se describe como estacional o perenne, según el alérgeno. Una misma persona puede tener las dos.',
    escalas: [
      { nombre: 'Clase ARIA (calculadora disponible)', componentes: 'Días por semana · semanas seguidas · impacto', formula: 'Persistente: 4 días o más por semana y 4 semanas seguidas o más.', interpretacion: 'Basta un aspecto afectado (sueño, actividades, trabajo o síntomas molestos) para llamarla moderada a grave.' },
      { nombre: 'Siguiente paso (calculadora disponible)', componentes: 'Lo que usa hoy · técnica · control · síntoma principal', formula: 'Corticoide nasal, después combinación con antihistamínico nasal.', interpretacion: 'Primero se corrige la técnica y la constancia.' },
      { nombre: 'Qué antihistamínico oral (calculadora disponible)', componentes: 'Sueño · riñón · hígado · embarazo · costo', formula: 'Siempre de segunda generación.', interpretacion: 'Ninguno es el mejor para todos.' },
      { nombre: 'Descongestivo: ¿se puede? (calculadora disponible)', componentes: 'Vía · días de uso · edad · enfermedades', formula: 'Nasal: no más de 5 días.', interpretacion: 'Detecta la rinitis por el propio descongestivo.' },
      { nombre: 'Inmunoterapia: ¿es candidato? (calculadora disponible)', componentes: 'Prueba positiva que concuerda · control · contraindicaciones', formula: 'De 3 a 5 años de tratamiento.', interpretacion: 'Es lo único que cambia la evolución de la alergia.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Reconocer la rinitis alérgica', color: '#3f6a63',
      figura: 'alergica-o-no',
      definicion: 'Reacción inmediata de la mucosa nasal por IgE contra algo que se respira: ácaros, pólenes, hongos o caspa de animales.',
      epidemiologia: 'En Corea afecta a cerca de 1 de cada 5 adultos; en Estados Unidos, 14 % tiene el diagnóstico hecho por un médico. Suele empezar en la niñez o la adolescencia; es rara antes de los 2 años.',
      factores_riesgo: ['Familia con alergia', 'Eccema o asma', 'Mascotas en casa', 'Humedad y polvo en el cuarto', 'Trabajo con harina, látex o animales'],
      clinica: 'Preguntar qué la provoca, en qué meses, si mejora fuera de casa o del trabajo, y si hay ronquido, sueño malo o silbidos en el pecho. Buscar ojeras oscuras, pliegue en el dorso de la nariz, mucosa pálida e hinchada.',
      criterios_dx: 'Historia compatible más prueba cutánea o IgE específica que concuerde. La comezón y los ojos rojos son lo que más la separa de las otras rinitis. Ningún hallazgo de la exploración la demuestra por sí solo.',
      dx_diferencial: 'El cornete hinchado se confunde con un pólipo. El cornete es rosado, firme, fijo y duele al tocarlo. El pólipo es pálido, blando, se mueve y no duele.',
      tx_medico: 'Si el cuadro es típico y leve, se puede iniciar tratamiento y pedir las pruebas después, sobre todo si no mejora o si se piensa en inmunoterapia.',
      criterios_tips: 'No dar antibiótico por moco amarillo de pocos días. No pedir radiografía de senos.',
      algoritmo: ['¿Comezón, estornudos, agua, ojos?', '¿Señales de alarma?', 'Explorar nariz, ojos, oídos y pulmón', 'Preguntar por asma', 'Clasificar', 'Tratar y citar en 2 a 4 semanas']
    },
    {
      nombre: 'Clasificar: frecuencia e impacto', color: '#4a5a73',
      figura: 'aria',
      definicion: 'La clase ARIA combina cuánto dura y cuánto estorba. Decide con qué se empieza.',
      criterios_dx: 'Intermitente: menos de 4 días por semana, o menos de 4 semanas seguidas. Persistente: 4 días o más por semana y 4 semanas seguidas o más. Leve: duerme bien, hace su vida normal y los síntomas no molestan. Moderada a grave: falla al menos una de esas cosas.',
      complementarios: 'Escala visual del 0 al 10: 5 o más se considera moderada a grave. Un cambio de unos 2 puntos ya importa. La prueba de control de la rinitis (RCAT) tiene 6 preguntas; el corte de buen control es de 21 puntos.',
      dx_diferencial: 'Quien tiene síntomas 3 días por semana todo el año queda como «intermitente», pero se comporta como persistente. Se trata según lo que vive, no según la etiqueta.',
      pronostico: 'La gravedad pesa más que la duración para elegir el tratamiento.',
      algoritmo: ['¿Cuántos días por semana?', '¿Cuántas semanas seguidas?', '¿Duerme, trabaja y hace deporte bien?', 'Escala del 0 al 10', 'Anotar para comparar']
    },
    {
      nombre: 'Pruebas de alergia', color: '#3d5a73',
      definicion: 'Buscan IgE contra un alérgeno concreto, en la piel o en la sangre. Dicen a qué está sensibilizada la persona, no si eso le causa síntomas.',
      criterios_dx: 'Se piden para confirmar el diagnóstico, para saber qué evitar y antes de la inmunoterapia. Una prueba positiva cuenta solo si la persona empeora al exponerse a ese alérgeno.',
      laboratorio: 'Prueba cutánea por punción o IgE específica en sangre, a alérgenos del aire de la región. Las dos son válidas. No pedir paneles de alimentos: su especificidad es menor de 50 % y llevan a dietas sin motivo.',
      complementarios: 'La prueba intradérmica positiva con punción negativa suele ser un falso positivo. La provocación nasal se reserva para centros especializados.',
      dx_diferencial: 'Comezón de boca con fruta cruda en alguien alérgico al polen: es el síndrome de alergia oral, una reacción cruzada. Suele ser leve.',
      criterios_tips: 'El antihistamínico altera la prueba en la piel, pero no la de sangre. No suspender otros fármacos por cuenta propia para hacerla.',
      algoritmo: ['Historia primero', 'Elegir alérgenos de la región', 'Punción o IgE en sangre', '¿Concuerda con los síntomas?', 'Si es negativa y la historia es clara: pensar en rinitis local']
    },
    {
      nombre: 'Rinitis alérgica local', color: '#5a6a3d',
      definicion: 'Alergia que solo se produce en la nariz. Los síntomas son iguales, pero la piel y la sangre salen negativas.',
      epidemiologia: 'Podría explicar hasta 1 de cada 4 rinitis en algunos centros, con grandes diferencias entre países. Es más común en mujeres y con ácaros.',
      clinica: 'Agua, estornudos y comezón, con conjuntivitis en más de la mitad y asma en una parte.',
      criterios_dx: 'Historia de alergia, prueba cutánea e IgE en sangre negativas, y provocación nasal positiva.',
      tx_medico: 'Igual que la rinitis alérgica común. Referir si no se controla.',
      dx_diferencial: 'Rinitis no alérgica: ahí predominan la congestión y el moco espeso, con poca comezón.',
      pronostico: 'Puede empeorar con los años y sumarse asma. La inmunoterapia ha funcionado en ensayos pequeños.',
      algoritmo: ['Historia clara de alergia', 'Piel y sangre negativas', 'Tratar como alérgica', 'Si no cede: provocación nasal en alergología']
    },
    {
      nombre: 'Rinitis no alérgica', color: '#8a6a2e',
      definicion: 'Síntomas crónicos sin IgE ni infección. Reúne varias causas, y muchas personas tienen también la alérgica: rinitis mixta.',
      epidemiologia: 'Más frecuente en mayores y con menos asma.',
      clinica: 'Vasomotora: por cambios de temperatura, aire frío y seco, olores fuertes o humo. Gustatoria: agua por la nariz al comer caliente o picante. Del embarazo: congestión. Del adulto mayor: goteo claro. Atrófica: costras, mal olor y sensación de nariz tapada con la nariz abierta.',
      criterios_dx: 'Por descarte: pruebas de alergia negativas, sin infección ni causa anatómica. Si hay estornudos y agua todo el año con pruebas negativas y buena respuesta al corticoide nasal, pensar en rinitis con eosinófilos.',
      tx_farmacologico: 'Corticoide nasal o azelastina nasal; si uno solo no basta, los dos. Azelastina: 2 disparos en cada fosa cada 12 h. Si el problema es el goteo: ipratropio nasal al 0,03 %, 2 disparos (42 µg) en cada fosa, 2 o 3 veces al día.',
      dx_diferencial: 'Atrófica sin cirugía previa: descartar sífilis, lepra y sarcoidosis. Congestión con hipotiroidismo o acromegalia.',
      criterios_tips: 'Montelukast no sirve aquí.',
      algoritmo: ['Pruebas de alergia negativas', 'Revisar fármacos', '¿Qué la provoca?', '¿Tapada o goteo?', 'Corticoide o azelastina', 'Goteo: ipratropio']
    },
    {
      nombre: 'Rinitis por fármacos y por descongestivo', color: '#8c3a3a',
      definicion: 'La nariz se tapa por un medicamento. El caso típico es el abuso de gotas descongestivas: cada vez duran menos y se usan más.',
      epidemiologia: 'Puede aparecer desde los 3 días de uso, o no aparecer en 6 semanas. Es muy variable.',
      factores_riesgo: ['Oximetazolina o xilometazolina por más de 5 días', 'Aspirina y otros antiinflamatorios', 'Alfabloqueadores para la próstata', 'Inhibidores de la enzima convertidora', 'Sildenafil', 'Clonidina y metildopa', 'Risperidona y clorpromazina', 'Gabapentina'],
      clinica: 'Nariz tapada casi sin comezón ni estornudos. «Si no me pongo las gotas, no duermo». Preguntar por las gotas de forma directa: muchos no las consideran medicina.',
      criterios_dx: 'Se diagnostica con la historia. No hay una prueba. Dos datos: el alivio dura cada vez menos y la congestión vuelve al dejar las gotas.',
      tx_medico: 'Suspender el descongestivo y explicar que la congestión empeora antes de mejorar.',
      tx_farmacologico: 'Corticoide nasal diario mientras se retira. En un estudio pequeño, la fluticasona nasal revirtió el efecto de rebote.',
      dx_diferencial: 'Congestión, pólipos y asma que empeora con aspirina: enfermedad respiratoria exacerbada por antiinflamatorios. Está en el tema Asma.',
      seguimiento_ambulatorio: 'Cita en 2 semanas. Si alguna vez se receta un descongestivo nasal, escribir la fecha en que debe dejarlo.',
      algoritmo: ['Lista completa de fármacos', 'Preguntar por gotas', 'Suspender', 'Corticoide nasal diario', 'Buscar la rinitis de fondo', 'Cita en 2 semanas']
    },
    {
      nombre: 'Señales de alarma en la nariz', color: '#8c2e3a',
      definicion: 'Datos que no se explican por alergia y que piden una revisión por otorrinolaringología.',
      criterios_dx: 'Un solo lado: tumor, cuerpo extraño o sinusitis dental. Agua clara por un lado: fuga de líquido cefalorraquídeo. Costras, sangrado, tabique perforado o nariz en silla de montar: vasculitis, sarcoidosis, cocaína o tumor. Mejilla hinchada o dormida, ojo desplazado, visión doble o ganglios en el cuello: tumor.',
      laboratorio: 'Beta-2 transferrina en el líquido si se sospecha fuga. Ya no se usa la glucosa. Si hay costras y síntomas generales: anticuerpos contra citoplasma de neutrófilos, orina y creatinina.',
      imagen: 'Endoscopia nasal y tomografía. Resonancia si hay una masa o una fuga.',
      dx_diferencial: 'En un niño con moco fétido de un lado: cuerpo extraño. Una pila de botón es una urgencia: quema y perfora el tabique. Pólipos en un niño: buscar fibrosis quística.',
      criterios_uci: 'El mismo día: pila de botón, visión doble u ojo desplazado, fiebre con dolor de cabeza intenso, o persona con las defensas muy bajas y costras negras.',
      criterios_trasplante: 'Otorrinolaringología urgente ante cualquiera de estos datos.',
      algoritmo: ['¿Un solo lado?', '¿Sangre o costras?', '¿Ojo, mejilla o cuello?', 'Endoscopia nasal', 'Tomografía', 'Referir']
    },
    {
      nombre: 'Corticoide nasal', color: '#3f6b52',
      figura: 'tecnica',
      definicion: 'Es el fármaco único más eficaz. Mejora las cuatro molestias de la nariz y también los ojos.',
      criterios_dx: 'De elección en la rinitis persistente y en la moderada a grave. Se recomienda sobre el antihistamínico oral.',
      tx_farmacologico: 'Adultos, 2 disparos en cada fosa una vez al día: fluticasona, mometasona o budesonida. Con control, bajar a 1 disparo en cada fosa. La guía ARIA sugiere fluticasona (furoato o propionato), con certeza baja. La budesonida está en la lista de medicamentos esenciales.',
      tx_medico: 'Usarlo a diario. Empieza a actuar en horas, pero su mayor efecto llega a las 2 semanas o más. Explicarlo evita que lo abandonen al tercer día.',
      tx_intervencionista: 'Técnica: sonarse, agitar el frasco, cabeza un poco hacia delante, apuntar hacia fuera (hacia la oreja del mismo lado) y no al tabique, inspirar suave y no sonarse enseguida.',
      pronostico: 'Lo más común es ardor, sequedad y sangrado leve: de 4 a 8 % en semanas y hasta 20 % en un año. A dosis habituales no se ha visto efecto en el eje suprarrenal.',
      criterios_tips: 'Con glaucoma o cataratas, avisar a oftalmología o preferir el antihistamínico nasal. En niños, la menor dosis eficaz y medir la talla.',
      seguimiento_ambulatorio: 'En cada consulta: técnica, sangrado y estado del tabique, escala del 0 al 10, y la dosis total si también usa corticoide inhalado.',
      algoritmo: ['Elegir uno disponible', 'Enseñar la técnica', 'A diario, sin saltos', 'Revisar en 2 a 4 semanas', 'Con control: bajar la dosis', 'Sin control: técnica y combinación']
    },
    {
      nombre: 'Antihistamínico nasal y combinación', color: '#3d6a73',
      definicion: 'Azelastina y olopatadina nasales. Actúan en unos 15 a 30 minutos. Juntas con un corticoide, son la opción más eficaz.',
      criterios_dx: 'Combinación: síntomas intensos desde el inicio, o corticoide nasal bien usado que no basta. Antihistamínico nasal solo: rinitis intermitente, miedo a los corticoides, glaucoma o sangrado por el corticoide.',
      tx_farmacologico: 'Azelastina: 1 o 2 disparos en cada fosa cada 12 h. Azelastina con fluticasona (137 y 50 µg por disparo): 1 disparo en cada fosa cada 12 h. La combinación actúa en unos 5 minutos.',
      tx_medico: 'Si no se consigue o es cara, dos frascos por separado son una alternativa razonable. También se puede usar la combinación unos días y seguir solo con el corticoide.',
      pronostico: 'Lo que más molesta es el sabor amargo. La somnolencia es poco frecuente. Si el sabor la hace abandonar, probar olopatadina con mometasona.',
      dx_diferencial: 'La guía ARIA 2024-2025 sugiere la combinación sobre el corticoide solo. La coreana la deja para cuando el corticoide no basta. La diferencia real en síntomas es pequeña; pesan el inicio rápido y el costo.',
      criterios_tips: 'No añadir un antihistamínico oral al corticoide nasal por rutina: no ha mostrado más alivio que el corticoide solo.',
      algoritmo: ['¿Usa bien el corticoide?', '¿Lleva 2 semanas o más?', 'Pasar a la combinación', 'Avisar del sabor amargo', 'Revisar en 2 a 4 semanas']
    },
    {
      nombre: 'Antihistamínicos orales', color: '#5a4a73',
      definicion: 'Quitan comezón, estornudos y agua. Ayudan poco a la nariz tapada.',
      criterios_dx: 'Útiles en la rinitis leve o intermitente y en quien no acepta aerosoles. Se recomiendan los de segunda generación.',
      tx_farmacologico: 'Una vez al día en adultos: loratadina 10 mg, cetirizina 10 mg (5 mg desde los 65 años), levocetirizina 5 mg en la noche, desloratadina 5 mg o fexofenadina 180 mg. Desloratadina con daño de riñón o hígado: 5 mg cada tercer día al inicio.',
      tx_medico: 'Elegir por sueño, riñón, costo y preferencia. Menos sueño: fexofenadina, bilastina y ebastina. Más sueño: cetirizina y levocetirizina; mejor de noche. En embarazo: loratadina o cetirizina.',
      pronostico: 'La fexofenadina, la bilastina y la rupatadina se afectan con jugo de toronja y otros jugos: tomarlas con agua. Al dejar la cetirizina tras un uso largo puede haber, rara vez, comezón intensa.',
      criterios_tips: 'Evitar clorfenamina, difenhidramina e hidroxizina. Dan sueño, bajan el rendimiento al manejar aunque la persona no lo note, y en mayores causan retención de orina, estreñimiento y delirium.',
      algoritmo: ['¿Leve o intermitente?', 'Segunda generación', '¿Riñón, hígado, sueño?', 'Una toma al día', 'Si predomina la nariz tapada: corticoide nasal']
    },
    {
      nombre: 'Ojos rojos y con comezón', color: '#73503d',
      definicion: 'Conjuntivitis alérgica que acompaña a la rinitis. Los dos ojos, con comezón y lagrimeo.',
      criterios_dx: 'La comezón es el dato central. Dolor, baja de visión, molestia a la luz o un solo ojo afectado no son de alergia.',
      tx_farmacologico: 'El corticoide nasal y el antihistamínico oral ya mejoran los ojos. La guía sugiere el antihistamínico oral sobre las gotas. Gotas de antihistamínico: para alivio muy rápido, hasta 7 días o cuando se necesiten en la rinitis de temporada. Se prefieren sobre el cromoglicato.',
      tx_medico: 'Compresas frías, lágrimas sin conservador y no tallarse.',
      dx_diferencial: 'Secreción purulenta: bacteriana. Ganglio delante de la oreja y contagio en casa: viral. Vesículas en el párpado: herpes.',
      criterios_uci: 'Dolor, baja de visión o pupila distinta: oftalmología el mismo día.',
      criterios_tips: 'No recetar gotas con corticoide sin que oftalmología haya revisado el ojo.',
      algoritmo: ['¿Comezón en los dos ojos?', '¿Dolor o baja de visión? Referir', 'Tratar la nariz', 'Antihistamínico oral', 'Gotas por pocos días si urge']
    },
    {
      nombre: 'Montelukast: solo en casos elegidos', color: '#6b3a5a',
      definicion: 'Antagonista de los leucotrienos. En la rinitis es menos eficaz que el corticoide nasal y no supera al antihistamínico oral.',
      criterios_dx: 'Se considera cuando lo demás no funcionó o no se tolera, y la persona prefiere tabletas, sobre todo si también tiene asma.',
      tx_farmacologico: 'Adultos: 10 mg una vez al día. Si también hay asma, una sola dosis por la noche para las dos. No sumar al antihistamínico oral ni al corticoide nasal por rutina.',
      clinica: 'Antes de darlo, preguntar por depresión, ansiedad, sueño e ideas suicidas.',
      pronostico: 'Advertencia de la agencia reguladora de Estados Unidos: insomnio, pesadillas, agitación, depresión e ideas suicidas. Son poco frecuentes, pero graves.',
      criterios_tips: 'No iniciar con montelukast. Si aparece un cambio de ánimo o de conducta, suspender y revisar ese mismo día.',
      dx_diferencial: 'La guía coreana sí lo sugiere en rinitis con asma. No reemplaza al corticoide inhalado.',
      seguimiento_ambulatorio: 'Preguntar por sueño, pesadillas, ánimo y conducta, también a la familia. Si a las 2 a 4 semanas no hay beneficio, suspender.',
      algoritmo: ['¿Ya usó bien lo demás?', '¿Antecedente psiquiátrico?', 'Explicar el riesgo', 'Prueba con fecha de revisión', 'Suspender si no ayuda']
    },
    {
      nombre: 'Descongestivos, ipratropio y cromoglicato', color: '#7a5a2e',
      definicion: 'Ayudas para un síntoma concreto. No controlan la alergia.',
      criterios_dx: 'Descongestivo nasal: nariz tan tapada que no entra el corticoide, por pocos días. Ipratropio nasal: goteo que no cede. Cromoglicato: antes de una exposición puntual, como visitar una casa con gato.',
      tx_farmacologico: 'Oximetazolina: 2 o 3 disparos en cada fosa cada 10 a 12 h, máximo 2 dosis al día. La ficha técnica pone el límite en 3 días; la guía ARIA, en 5. Ipratropio al 0,03 %: 2 disparos en cada fosa, 2 o 3 veces al día; se puede sumar al corticoide nasal.',
      tx_medico: 'La fenilefrina oral no ha mostrado ser eficaz. La pseudoefedrina sí descongestiona, pero la guía ARIA pide no usar descongestivos orales de forma regular.',
      dx_diferencial: 'Evitar el oral, o usarlo con mucha cautela: hipertensión sin control, arritmia, angina, enfermedad vascular cerebral, glaucoma, próstata con obstrucción e hipertiroidismo. No usarlo con inhibidores de la monoaminooxidasa.',
      criterios_tips: 'El descongestivo nasal se desaconseja en embarazo, en menores de 12 años y en adultos mayores.',
      algoritmo: ['¿Qué síntoma domina?', 'Tapada: descongestivo nasal, hasta 5 días', 'Goteo: ipratropio', 'Exposición puntual: cromoglicato', 'Mantener el corticoide nasal']
    },
    {
      nombre: 'Rinitis que no cede', color: '#8c4a2e',
      definicion: 'Síntomas que siguen afectando la vida a pesar de un tratamiento bien hecho.',
      criterios_dx: 'Antes de llamarla resistente, revisar en orden: ¿lo usa a diario?, ¿con buena técnica?, ¿sigue expuesto?, ¿usa descongestivo?, ¿es otro diagnóstico?',
      tx_farmacologico: 'Combinación de corticoide y antihistamínico nasales. Si es muy intensa y no cede, un curso corto de corticoide oral, de 5 a 7 días, es una opción de certeza muy baja.',
      tx_intervencionista: 'La reducción de los cornetes inferiores mejora la nariz tapada por más de un año, con evidencia de baja calidad. El tabique desviado que obstruye también se valora.',
      criterios_tips: 'No aplicar corticoide de depósito intramuscular. Una sola inyección puede frenar la suprarrenal hasta 3 semanas, y repetirla cada año se asoció a osteoporosis y diabetes.',
      criterios_trasplante: 'Alergología para inmunoterapia. Otorrinolaringología si hay obstrucción fija, pólipos o señales de alarma.',
      pronostico: 'Incluso los cursos cortos de corticoide oral tienen riesgos: sangrado digestivo, sepsis e insuficiencia cardiaca.',
      algoritmo: ['Constancia y técnica', 'Exposición y descongestivos', 'Reconsiderar el diagnóstico', 'Combinación nasal', 'Referir: alergología u otorrino']
    },
    {
      nombre: 'Lavado nasal y control del ambiente', color: '#4a6b7a',
      definicion: 'Medidas que acompañan al tratamiento. No lo reemplazan.',
      tx_medico: 'Lavado con solución salina: alivia, es barato y seguro, también en el embarazo. Se hace antes del aerosol. Es menos eficaz que el corticoide nasal. <strong>Ácaros:</strong> fundas impermeables, lavar la ropa de cama cada semana a 60 °C y quitar alfombras del cuarto. <strong>Mascotas:</strong> fuera del cuarto y baño cada 2 semanas. <strong>Polen:</strong> cerrar ventanas y bañarse al volver a casa.',
      criterios_tips: 'No usar agua de la llave sin hervir: puede llevar amibas que causan una meningoencefalitis mortal. Usar agua estéril, o hervirla de 1 a 5 minutos y dejarla enfriar.',
      pronostico: 'Estas medidas bajan los alérgenos, pero su efecto en los síntomas es modesto e incierto. Aplicar varias juntas y no exigir gastos que la familia no puede hacer.',
      epidemiologia: 'En la alergia al polen, empezar el fármaco unas 2 semanas antes de la temporada reduce los síntomas al inicio. La evidencia es de muy baja calidad.',
      algoritmo: ['Lavado, luego aerosol', 'Agua estéril o hervida', 'Atacar el alérgeno que sale en la prueba', 'Empezar por el cuarto', 'No gastar en lo que no aplica']
    },
    {
      nombre: 'Inmunoterapia con alérgenos', color: '#3d5a8c',
      figura: 'pasos',
      definicion: 'Dosis crecientes del alérgeno, inyectadas o bajo la lengua, para que el cuerpo lo tolere. Es lo único que cambia la evolución.',
      criterios_dx: 'Rinitis moderada a grave con prueba positiva que concuerda con los síntomas, y además: no se controla con fármacos, no los tolera o prefiere no usarlos a largo plazo. También con asma leve o moderada controlada.',
      clinica: 'Preguntar por asma mal controlada, cáncer activo, enfermedad autoinmune activa, embarazo, betabloqueador y si podrá cumplir de 3 a 5 años.',
      tx_medico: 'Inyectada: se aplica en un lugar capaz de tratar anafilaxia, con 30 minutos de vigilancia después de cada dosis. Bajo la lengua: la primera dosis en consulta y las demás en casa. La eficacia es parecida.',
      criterios_uci: 'Ronchas, falta de aire, mareo o vómito tras una dosis: es anafilaxia. Adrenalina intramuscular de inmediato.',
      criterios_tips: 'No iniciar con asma sin control, cáncer activo, autoinmunidad sin control ni durante el embarazo. Si ya la recibía y se embaraza, puede continuar. La forma sublingual no se da con esofagitis eosinofílica.',
      pronostico: 'En un análisis de 8 ensayos, redujo a la mitad la aparición de asma en personas con rinitis. En algunos, el beneficio sigue después de terminar; otros recaen.',
      algoritmo: ['Prueba positiva que concuerda', '¿Asma controlada?', '¿Contraindicaciones?', '¿Puede cumplir 3 años o más?', 'Alergología', 'Revisión al menos cada año']
    },
    {
      nombre: 'Rinitis y asma: una sola vía', color: '#4a4a7a',
      definicion: 'La nariz y los bronquios se inflaman juntos. Tratar bien la nariz puede ayudar a controlar el asma.',
      epidemiologia: 'De 75 a 80 % de las personas con asma tiene rinitis. De 10 a 40 % de las que tienen rinitis tiene asma.',
      clinica: 'Preguntar en toda rinitis: ¿silbidos?, ¿tos en la noche o con ejercicio?, ¿pecho apretado?, ¿ha usado inhalador?',
      criterios_dx: 'Con cualquiera de esos síntomas, explorar el tórax y pedir espirometría con broncodilatador.',
      complementarios: 'La tos crónica en una rinitis obliga a pensar en asma, goteo posterior y reflujo. Pueden coexistir.',
      tx_medico: 'Cada vía lleva su tratamiento: corticoide nasal para la nariz y corticoide inhalado para el bronquio. Uno no reemplaza al otro. Sumar las dosis de los dos.',
      dx_diferencial: 'Pólipos, pérdida del olfato y crisis con aspirina: enfermedad respiratoria exacerbada por antiinflamatorios.',
      criterios_tips: 'No dejar el asma tratada solo con montelukast para «cubrir las dos».',
      algoritmo: ['Preguntar por el pecho', 'Espirometría si hay síntomas', 'Tratar las dos vías', 'Revisar inhalador y aerosol', 'Asma controlada antes de la inmunoterapia']
    },
    {
      nombre: 'Embarazo y adulto mayor', color: '#7a4a5a',
      definicion: 'Dos grupos en que cambia qué se elige y qué se evita.',
      epidemiologia: 'Hasta 30 % de los adultos mayores tiene rinitis; en ellos son frecuentes la causada por fármacos y el goteo claro.',
      clinica: 'En el embarazo hay congestión hormonal aunque no exista alergia. En el mayor, revisar alfabloqueadores e inhibidores de la enzima convertidora.',
      criterios_dx: 'En el embarazo basta la historia. La prueba cutánea puede esperar; si hace falta, se pide IgE en sangre.',
      tx_farmacologico: 'Embarazo: lavado nasal primero; después budesonida, fluticasona o mometasona nasales; oral, loratadina o cetirizina. Adulto mayor: corticoide nasal; goteo, ipratropio nasal; cetirizina, no más de 5 mg al día.',
      criterios_tips: 'Embarazo: evitar triamcinolona nasal y todo descongestivo, sobre todo en el primer trimestre. Adulto mayor: evitar antihistamínicos de primera generación y descongestivos.',
      pronostico: 'De los antihistamínicos nasales hay pocos datos en el embarazo.',
      algoritmo: ['Lavado nasal', 'Corticoide nasal, menor dosis eficaz', 'Embarazo: loratadina o cetirizina', 'Mayor: revisar fármacos', 'Evitar descongestivos']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Primera revisión a las 2 a 4 semanas. Cuatro preguntas: ¿lo usa?, ¿cómo lo usa?, ¿cuánto le molesta hoy del 0 al 10?, ¿cómo está el pecho?',
    parametros: [
      'Escala del 0 al 10, comparada con la anterior',
      'Pedir que muestre la técnica con su propio frasco',
      'Días que olvidó el aerosol en la última semana',
      'Uso de gotas descongestivas',
      'Sueño, trabajo o escuela',
      'Silbidos, tos nocturna o uso de inhalador',
      'Sangrado de nariz: mirar el tabique'
    ],
    criterios_uci_general: 'Visión doble, ojo desplazado, costras negras, fiebre con dolor de cabeza intenso, o falta de aire. Eso no es rinitis.',
    criterios_tips_general: 'No cambiar de fármaco sin ver antes la técnica. Con control, bajar a la menor dosis que lo mantenga.',
    criterios_trasplante_general: 'Alergología: mal control con la combinación nasal, o interés en inmunoterapia. Otorrinolaringología: señales de alarma, pólipos u obstrucción fija.',
    prevencion: '<strong>Alergia de temporada:</strong> empezar unas 2 semanas antes. <strong>Descongestivo:</strong> con fecha de término. <strong>Humo de tabaco:</strong> evitarlo, también el ajeno.'
  }
};

export const compCites = {
  'Reconocer la rinitis alérgica': { definicion: [4, 6], epidemiologia: [4, 6, 3], clinica: [3, 6], criterios_dx: [3], dx_diferencial: [6], criterios_tips: [3, 6] },
  'Clasificar: frecuencia e impacto': { criterios_dx: [3], complementarios: [3], dx_diferencial: [3], pronostico: [1] },
  'Pruebas de alergia': { criterios_dx: [3, 6], laboratorio: [3], complementarios: [3], dx_diferencial: [3] },
  'Rinitis alérgica local': { definicion: [3], epidemiologia: [3], clinica: [3], criterios_dx: [3], dx_diferencial: [3], pronostico: [3] },
  'Rinitis no alérgica': { definicion: [3], epidemiologia: [3], clinica: [3], criterios_dx: [3], tx_farmacologico: [3, 9], dx_diferencial: [3], criterios_tips: [3] },
  'Rinitis por fármacos y por descongestivo': { definicion: [8], epidemiologia: [3], criterios_dx: [8], tx_farmacologico: [3] },
  'Señales de alarma en la nariz': { criterios_dx: [6, 3], laboratorio: [3], imagen: [3], dx_diferencial: [3, 6], criterios_trasplante: [6] },
  'Corticoide nasal': { definicion: [3], criterios_dx: [2, 3], tx_farmacologico: [1, 9], tx_medico: [3], pronostico: [3], criterios_tips: [1, 3] },
  'Antihistamínico nasal y combinación': { definicion: [3], criterios_dx: [1, 4], tx_farmacologico: [9, 3], tx_medico: [1, 3], pronostico: [1, 3], dx_diferencial: [1, 4], criterios_tips: [3] },
  'Antihistamínicos orales': { criterios_dx: [2, 4], tx_farmacologico: [10], tx_medico: [2], pronostico: [2], criterios_tips: [3] },
  'Ojos rojos y con comezón': { criterios_dx: [6], tx_farmacologico: [2, 3] },
  'Montelukast: solo en casos elegidos': { definicion: [2, 3], criterios_dx: [2, 3], tx_farmacologico: [10, 2, 3], pronostico: [2, 3], dx_diferencial: [4] },
  'Descongestivos, ipratropio y cromoglicato': { criterios_dx: [3], tx_farmacologico: [9, 1, 3], tx_medico: [2, 3], dx_diferencial: [3], criterios_tips: [1] },
  'Rinitis que no cede': { criterios_dx: [3], tx_farmacologico: [1, 3], tx_intervencionista: [5], criterios_tips: [3], criterios_trasplante: [6], pronostico: [6] },
  'Lavado nasal y control del ambiente': { tx_medico: [3, 5], criterios_tips: [3, 5], pronostico: [5], epidemiologia: [4] },
  'Inmunoterapia con alérgenos': { criterios_dx: [3], tx_medico: [3, 5, 7], criterios_tips: [3, 7], pronostico: [5, 3] },
  'Rinitis y asma: una sola vía': { epidemiologia: [3, 4], criterios_dx: [3], complementarios: [3] },
  'Embarazo y adulto mayor': { epidemiologia: [3], clinica: [3], criterios_dx: [3], tx_farmacologico: [2, 3, 10], criterios_tips: [1, 2, 3], pronostico: [3] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Estornudo diez veces seguidas al tender la cama»', p: 'Alergia a ácaros', desc: 'Fundas, ropa de cama a 60 °C y corticoide nasal.' },
  { s: '«Sin mis gotas no puedo dormir»', p: 'Rinitis por descongestivo', desc: 'Preguntar desde cuándo. Suspender y cubrir con corticoide nasal.' },
  { s: '«El aerosol no me hizo nada»', p: 'Técnica o constancia', desc: 'Pedir que lo aplique en la consulta. ¿Cuántos días lo usó?' },
  { s: '«Me gotea la nariz cuando como caldo picante»', p: 'Rinitis gustatoria', desc: 'No es alergia al alimento. Ipratropio nasal si molesta.' },
  { s: '«Me sale agua solo por un lado al agacharme»', p: 'Fuga de líquido cefalorraquídeo', desc: 'Beta-2 transferrina y otorrinolaringología.' },
  { s: '«Se me tapa la nariz y dejé de oler»', p: 'Pólipos', desc: 'Endoscopia nasal. Preguntar por asma y aspirina.' }
];

export const escalaRefs = {
  'Clase ARIA (calculadora disponible)': [3],
  'Siguiente paso (calculadora disponible)': [1, 2, 3],
  'Qué antihistamínico oral (calculadora disponible)': [2, 10],
  'Descongestivo: ¿se puede? (calculadora disponible)': [1, 3, 9],
  'Inmunoterapia: ¿es candidato? (calculadora disponible)': [3, 7]
};
export const escalaCalc = {
  'Clase ARIA (calculadora disponible)': 'arClase',
  'Siguiente paso (calculadora disponible)': 'arPaso',
  'Qué antihistamínico oral (calculadora disponible)': 'arOral',
  'Descongestivo: ¿se puede? (calculadora disponible)': 'arDescongestivo',
  'Inmunoterapia: ¿es candidato? (calculadora disponible)': 'arInmuno'
};

export const compGroups = [
  { title: 'Reconocer y clasificar', items: ['Reconocer la rinitis alérgica', 'Clasificar: frecuencia e impacto', 'Pruebas de alergia', 'Señales de alarma en la nariz'] },
  { title: 'Otras rinitis', items: ['Rinitis alérgica local', 'Rinitis no alérgica', 'Rinitis por fármacos y por descongestivo'] },
  { title: 'Tratamiento de base', items: ['Corticoide nasal', 'Antihistamínico nasal y combinación', 'Antihistamínicos orales', 'Lavado nasal y control del ambiente'] },
  { title: 'Ayudas y casos difíciles', items: ['Ojos rojos y con comezón', 'Descongestivos, ipratropio y cromoglicato', 'Montelukast: solo en casos elegidos', 'Rinitis que no cede', 'Inmunoterapia con alérgenos'] },
  { title: 'Situaciones especiales', items: ['Rinitis y asma: una sola vía', 'Embarazo y adulto mayor'] }
];

export const complicacionesIntro = 'Dieciocho fichas en cinco grupos. El asma, el eccema y las vasculitis tienen su propio tema, con más detalle.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Qué la favorece',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce o cuándo se usa',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otros estudios',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Técnica y procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  seguimiento_ambulatorio: 'Qué vigilar',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Se diagnostica con la historia y se confirma con una prueba de alergia que concuerde. La imagen no hace falta.';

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
  root: { title: 'Estornudos, comezón, agua o nariz tapada', color: '#3f6a63', target: 'definicion' },
  branches: [
    { title: 'Parece alérgica', sub: 'Comezón, ojos, los dos lados', color: '#3f6b52', target: 'diagnostico', leaves: [
      { title: 'Leve e intermitente', sub: 'Antihistamínico', color: '#5a4a73', target: 'complicaciones' },
      { title: 'Persistente o intensa', sub: 'Corticoide nasal', color: '#3f6b52', target: 'complicaciones' },
      { title: 'No cede', sub: 'Técnica y combinación', color: '#8c4a2e', target: 'complicaciones' }
    ] },
    { title: 'No parece alérgica', sub: 'Pruebas negativas', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Frío, olores, comida', sub: 'No alérgica', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Gotas o fármacos', sub: 'Suspender', color: '#8c3a3a', target: 'complicaciones' }
    ] },
    { title: 'Señal de alarma', sub: 'Un lado, sangre, costras, ojo', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Endoscopia nasal', sub: 'Otorrinolaringología', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [3, 6], laboratorio: [3], no_invasivos: [3], imagen: [3, 6] };
export const clasificacionCite = [3];
export const seguimientoCite = [3, 6];
export const figurasDefinicion = ['alergica-o-no'];
export const figurasClasificacion = ['aria'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const fila = (y, t, a, b) => `
  <line x1="6" y1="${y + 30}" x2="474" y2="${y + 30}" stroke="var(--line)"/>
  <text x="10" y="${y + 20}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="176" y="${y + 20}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="332" y="${y + 20}" font-size="13.5" fill="var(--ink)">${b}</text>`;

export const figuras = {
  'alergica-o-no': {
    titulo: '¿Alérgica o no alérgica?',
    fuente: 'Parámetro de práctica de Estados Unidos, 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 232" role="img" aria-labelledby="ra-a-t ra-a-d">
      <title id="ra-a-t">Diferencias entre rinitis alérgica y no alérgica</title>
      <desc id="ra-a-d">Alérgica: comezón frecuente, ojos rojos muy frecuentes, estornudos casi en todos, la provocan ácaros, polen y mascotas, y la prueba de alergia es positiva. No alérgica: comezón rara, ojos poco afectados, menos estornudos, la provocan frío, olores y comida, y la prueba es negativa.</desc>
      <rect x="170" y="4" width="148" height="30" rx="6" fill="${VERDE}"/><text x="244" y="24" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">Alérgica</text>
      <rect x="326" y="4" width="148" height="30" rx="6" fill="${AMBAR}"/><text x="400" y="24" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">No alérgica</text>
      ${fila(38, 'Comezón', 'Común', 'Muy rara')}
      ${fila(70, 'Ojos', 'Muy común', 'Poco común')}
      ${fila(102, 'Estornudos', 'Casi en todos', 'Menos')}
      ${fila(134, 'La provocan', 'Ácaros, polen', 'Frío, olores')}
      ${fila(166, 'Inicio', 'Niñez, juventud', 'Edad mayor')}
      ${fila(198, 'Prueba de alergia', 'Positiva', 'Negativa')}
    </svg>`
  },
  'aria': {
    titulo: 'Dos preguntas para clasificarla',
    fuente: 'Clasificación ARIA (dibujo propio).',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="ra-c-t ra-c-d">
      <title id="ra-c-t">Clasificación ARIA</title>
      <desc id="ra-c-d">Frecuencia. Intermitente: menos de 4 días por semana o menos de 4 semanas seguidas. Persistente: 4 días o más y 4 semanas o más. Impacto. Leve: duerme bien y hace su vida normal. Moderada a grave: sueño, actividades, trabajo o síntomas molestos, basta uno.</desc>
      <text x="8" y="18" font-size="14.5" font-weight="700" fill="var(--ink)">1. ¿Con qué frecuencia?</text>
      ${caja(26, 60, 'Intermitente', 'Menos de 4 días o 4 semanas', AZUL, 6, 230)}
      ${caja(26, 60, 'Persistente', '4 días y 4 semanas, o más', AMBAR, 244, 230)}
      <text x="8" y="112" font-size="14.5" font-weight="700" fill="var(--ink)">2. ¿Cuánto afecta?</text>
      ${caja(120, 60, 'Leve', 'Duerme y vive normal', VERDE, 6, 230)}
      ${caja(120, 60, 'Moderada a grave', 'Basta un aspecto afectado', ROJO, 244, 230)}
      <text x="8" y="204" font-size="13.5" fill="var(--ink-dim)">Aspectos: sueño, actividades y deporte, trabajo o escuela,</text>
      <text x="8" y="222" font-size="13.5" fill="var(--ink-dim)">y síntomas que molestan.</text>
      <text x="8" y="250" font-size="13.5" font-weight="700" fill="var(--ink)">Escala del 0 al 10: con 5 o más, moderada a grave.</text>
    </svg>`
  },
  'tecnica': {
    titulo: 'Cómo aplicar el aerosol nasal',
    fuente: 'Dibujo propio.',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="ra-t-t ra-t-d">
      <title id="ra-t-t">Técnica del aerosol nasal</title>
      <desc id="ra-t-d">Cinco pasos. Sonarse o lavarse la nariz. Agitar el frasco y bajar un poco la cabeza. Apuntar hacia fuera, hacia la oreja del mismo lado, lejos del tabique. Disparar e inspirar suave. No sonarse enseguida. Usarlo a diario.</desc>
      ${caja(4, 52, '1. Sonarse o lavarse la nariz', 'Para que el fármaco llegue a la mucosa', AZUL)}
      ${caja(62, 52, '2. Agitar y bajar un poco la cabeza', 'No echarla hacia atrás: se va a la garganta', AZUL)}
      ${caja(120, 52, '3. Apuntar hacia la oreja del mismo lado', 'Nunca al tabique: así sangra menos', ROJO)}
      ${caja(178, 52, '4. Disparar e inspirar suave', 'Aspirar fuerte lo lleva a la garganta', AZUL)}
      ${caja(236, 52, '5. No sonarse enseguida, y usarlo a diario', 'El mayor efecto llega a las 2 semanas', VERDE)}
    </svg>`
  },
  'pasos': {
    titulo: 'Del síntoma leve a la inmunoterapia',
    fuente: 'ARIA-EAACI 2024-2025 y parámetro de Estados Unidos 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="ra-p-t ra-p-d">
      <title id="ra-p-t">Escalones del tratamiento</title>
      <desc id="ra-p-d">Leve e intermitente: antihistamínico oral de segunda generación o nasal. Persistente o moderada: corticoide nasal diario. No basta o es intensa: corticoide con antihistamínico nasal. Sigue sin control: revisar diagnóstico y referir para inmunoterapia. En todos: lavado, evitar el alérgeno y revisar la técnica.</desc>
      ${caja(4, 52, 'Leve e intermitente', 'Antihistamínico oral o nasal', VERDE)}
      ${caja(62, 52, 'Persistente, o moderada a grave', 'Corticoide nasal todos los días', AZUL)}
      ${caja(120, 52, 'Intensa, o el corticoide no basta', 'Corticoide y antihistamínico nasales juntos', AMBAR)}
      ${caja(178, 52, 'Sigue sin control', 'Revisar el diagnóstico. Inmunoterapia', ROJO)}
      <text x="8" y="256" font-size="14" font-weight="700" fill="var(--ink)">En todos los escalones</text>
      <text x="8" y="276" font-size="13.5" fill="var(--ink-dim)">Lavado nasal, evitar el alérgeno y revisar la técnica.</text>
    </svg>`
  }
};
