// topics/cancer-laringe/content.js - Cáncer de laringe: de la ronquera a la vida después de la laringectomía.
//
// Alcance: lo que decide un internista. Cuándo mandar a ver la laringe, cómo se reparte el tratamiento según la etapa, la vía aérea
//   amenazada, el estoma y las secuelas. Se enlaza, sin repetirlo, con tamizaje-oncologico (criterios de tomografía de pulmón),
//   toxicidad-quimio-radioterapia (mucositis, cisplatino), soporte-sintomas-cancer (dolor), nodulo-cancer-tiroides (parálisis
//   recurrencial) y ventilacion-mecanica (intubación).
//
// Fuentes: [1] guía coreana 2025, [2] guía del Reino Unido 2016, [3] ESMO panasiática 2021, [4] y [5] ronquera, [6] displasia,
//   [7] a [9] riesgo y tabaco, [10] cartílago, [11] T1 láser o radioterapia, [12] RTOG 91-11, [13] traqueostomía urgente 2026,
//   [14] reducir el tumor, [15] a [18] estoma y prótesis de voz, [19] fístula, [20] carótida, [21] hipotiroidismo, [22] deglución,
//   [23] pulmón, [24] a [26] inmunoterapia, [27] retraso, [28] quién no puede recibir cisplatino.
//
// Avisos de lectura:
//   - La NCCN de cabeza y cuello no se consultó ni se cita: su licencia lo impide. [1] la menciona; aquí se usan solo las
//     recomendaciones propias de [1].
//   - T4: [2] (2016) acepta conservar la laringe si el tumor no sale a los tejidos del cuello; [1] (2025) halló menor supervivencia con
//     quimiorradioterapia en T4 y apoya la laringectomía. Se escribe la postura de 2025 y se deja dicha la excepción.
//   - T1 de cuerda vocal: [1] y [11] favorecen al láser en conservación de la laringe, pero son datos sin sorteo: ambas opciones valen.
//   - [4] y [6] se leyeron en su resumen, que es lo abierto; [12] también, completada con lo que [2] cita del ensayo.
//   - El plazo «4 semanas» para la laringoscopia viene de la guía estadounidense citada en [5]. El plazo de 2 semanas con datos de alarma
//     es práctico, y así se dice.
export const meta = {
  id: 'cancer-laringe',
  titulo: 'Cáncer de laringe',
  accent: '#7a3b2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Casi siempre es un <strong>carcinoma epidermoide</strong> ligado al tabaco y al alcohol. La laringe tiene tres pisos: <strong>supraglotis</strong>, arriba; <strong>glotis</strong>, donde están las cuerdas vocales; y <strong>subglotis</strong>, abajo. El piso donde nace decide el primer síntoma y el pronóstico.</p>
<p style="margin:0 0 14px;">En la cuerda vocal, un tumor pequeño ya cambia la voz. Por eso se puede descubrir temprano, cuando más de 9 de cada 10 personas se controla con un solo tratamiento. En la supraglotis da síntomas tarde y llega antes a los ganglios.</p>
<p style="margin:0;">La regla del tema: <strong>una ronquera que dura 4 semanas, o antes si la persona fuma, obliga a ver la laringe</strong>. No se trata a ciegas con antibiótico ni con corticoide. Y el <strong>estridor en reposo</strong> no espera ningún estudio.</p>`;
export const definicionCite = [1, 2, 4, 5];

export const bibliografia = [
  'Jang JY, Kim GJ, Kim SY, Kim MS, Lee DK, Kwon M, et al. Guidelines for the treatment of laryngeal cancer from the Korean Society of Head and Neck Surgery. Clin Exp Otorhinolaryngol. 2025;18(2):89-108. doi:10.21053/ceo.2025.00009',
  'Jones TM, De M, Foran B, Harrington K, Mortimore S. Laryngeal cancer: United Kingdom National Multidisciplinary guidelines. J Laryngol Otol. 2016;130(S2):S75-S82. doi:10.1017/S0022215116000487',
  'Keam B, Machiels JP, Kim HR, Licitra L, Golusinski W, Gregoire V, et al. Pan-Asian adaptation of the EHNS-ESMO-ESTRO clinical practice guidelines for the diagnosis, treatment and follow-up of patients with squamous cell carcinoma of the head and neck. ESMO Open. 2021;6(6):100309. doi:10.1016/j.esmoop.2021.100309',
  'Reiter R, Hoffmann TK, Pickhard A, Brosch S. Hoarseness: causes and treatments. Dtsch Arztebl Int. 2015;112(19):329-337. doi:10.3238/arztebl.2015.0329',
  'Howlett J, Singer J, Lee T, Hu A. Time to laryngoscopy for hoarseness in Canada: are the American Academy of Otolaryngology guidelines feasible? OTO Open. 2020;4(2):2473974X20932500. doi:10.1177/2473974X20932500',
  'Horton G, Philteos J, Lin RJ. Malignant transformation of dysplastic vocal fold lesions: a systematic review and meta-analysis. JAMA Otolaryngol Head Neck Surg. 2024;150(7):556-563. doi:10.1001/jamaoto.2024.1008',
  'Barsouk A, Aluru JS, Rawla P, Saginala K, Barsouk A. Epidemiology, risk factors, and prevention of head and neck squamous cell carcinoma. Med Sci (Basel). 2023;11(2):42. doi:10.3390/medsci11020042',
  'Khalifeh M, Ginex P, Boffetta P. Reduction of head and neck cancer risk following smoking cessation: a systematic review and meta-analysis. BMJ Open. 2024;14(8):e074723. doi:10.1136/bmjopen-2023-074723',
  'Johnson DE, Burtness B, Leemans CR, Lui VWY, Bauman JE, Grandis JR. Head and neck squamous cell carcinoma. Nat Rev Dis Primers. 2020;6(1):92. doi:10.1038/s41572-020-00224-3',
  'Thurnheer SE, Rupp NJ, Balermpas P, Hüllner MW, Morand GB. Diagnostic value, sensitivity and specificity of CT, MRI, and PET in evaluation of cartilage invasion in laryngeal and hypopharyngeal cancer. Sci Rep. 2025;15(1):43365. doi:10.1038/s41598-025-27426-7',
  'Vaculik MF, MacKay CA, Taylor SM, Trites JRB, Hart RD, Rigby MH. Systematic review and meta-analysis of T1 glottic cancer outcomes comparing CO2 transoral laser microsurgery and radiotherapy. J Otolaryngol Head Neck Surg. 2019;48(1):44. doi:10.1186/s40463-019-0367-2',
  'Forastiere AA, Zhang Q, Weber RS, Maor MH, Goepfert H, Pajak TF, et al. Long-term results of RTOG 91-11: a comparison of three nonsurgical treatment strategies to preserve the larynx in patients with locally advanced larynx cancer. J Clin Oncol. 2013;31(7):845-852. doi:10.1200/JCO.2012.43.6097',
  'Santa Ritta Barreira CE, de Farias TP, Dias FL, de Araujo Lima RRM, Santos IC, de Castro Lima Santos SR, et al. Urgent and emergency tracheostomy in head and neck cancer: practical guide from the Brazilian Society of Surgical Oncology (SBCO). Braz J Otorhinolaryngol. 2026;92(5):101865. doi:10.1016/j.bjorl.2026.101865',
  'Gul F, Teleke YC, Yalciner G, Babademez MA. Debulking obstructing laryngeal cancers to avoid tracheotomy. Braz J Otorhinolaryngol. 2021;87(1):74-79. doi:10.1016/j.bjorl.2019.07.004',
  'El-Sayed IH, Ryan S, Schell H, Rappazini R, Wang SJ. Identifying and improving knowledge deficits of emergency airway management of tracheotomy and laryngectomy patients: a pilot patient safety initiative. Int J Otolaryngol. 2010;2010:638742. doi:10.1155/2010/638742',
  'Sparks F, Gilbody N, Hilari K. Evaluation of a novel simulation-based training for urgent laryngectomy care. BMC Med Educ. 2025;25(1):442. doi:10.1186/s12909-025-06964-8',
  'Kramp B, Dommerich S. Tracheostomy cannulas and voice prosthesis. GMS Curr Top Otorhinolaryngol Head Neck Surg. 2009;8:Doc05. doi:10.3205/cto000057',
  'Mayo-Yáñez M, Klein-Rodríguez A, López-Eiroa A, Cabo-Varela I, Rivera-Rivera R, Parente-Arias P. Evidence-based recommendations in primary tracheoesophageal puncture for voice prosthesis rehabilitation. Healthcare (Basel). 2024;12(6):652. doi:10.3390/healthcare12060652',
  'Gomis-Lleal E, Sampieri C, Costa-González JM, Vilaseca-González I, Avilés-Jurado FX, Bernal-Sprekelsen M. Pharyngocutaneous fistula following total laryngectomy: a systematic review of risk factors and management strategies (2010-2024). Eur Arch Otorhinolaryngol. 2026;283(7):4609-4618. doi:10.1007/s00405-026-10157-4',
  'Suárez C, Fernández-Alvarez V, Hamoir M, Mendenhall WM, Strojan P, Quer M, et al. Carotid blowout syndrome: modern trends in management. Cancer Manag Res. 2018;10:5617-5628. doi:10.2147/CMAR.S180164',
  'Plaat RE, van Dijk BAC, Muller Kobold AC, Steenbakkers RJHM, Links TP, van der Laan BFAM, et al. Onset of hypothyroidism after total laryngectomy: effects of thyroid gland surgery and preoperative and postoperative radiotherapy. Head Neck. 2020;42(4):636-644. doi:10.1002/hed.26048',
  'Schellen C, Konings M, Vergauwen A, Van den Steen L, Baudelet M, Van Nuffelen G. Management of dysphagia in head and neck cancer: current and future perspectives. Front Oncol. 2026;16:1799956. doi:10.3389/fonc.2026.1799956',
  'Piersiala K, Akst LM, Hillel AT, Best SR. CT lung screening in patients with laryngeal cancer. Sci Rep. 2020;10(1):4676. doi:10.1038/s41598-020-61511-3',
  'Harrington KJ, Burtness B, Greil R, Soulières D, Tahara M, de Castro G Jr, et al. Pembrolizumab with or without chemotherapy in recurrent or metastatic head and neck squamous cell carcinoma: updated results of the phase III KEYNOTE-048 study. J Clin Oncol. 2023;41(4):790-802. doi:10.1200/JCO.21.02508',
  'Vuille JA, Szturz P. Recent highlights and breakthroughs in immunotherapy for head and neck cancers. Curr Opin Oncol. 2026;38(3):201-211. doi:10.1097/CCO.0000000000001211',
  'Brammer B, Gross JH, Boyce BJ, Saba NF, Schmitt NC. Implementing perioperative immunotherapy for head and neck cancer after KEYNOTE-689: questions and challenges. Transl Cancer Res. 2025;14(12):8221-8227. doi:10.21037/tcr-2025-2042',
  'Lu YA, Tsai MS, Lee LA, Lee SR, Lin LY, Chang CF, et al. Seeking medical assistance for dysphonia is associated with an improved survival rate in laryngeal cancer: real-world evidence. Diagnostics (Basel). 2021;11(2):255. doi:10.3390/diagnostics11020255',
  'Kim SS, Liu HC, Mell LK. Treatment considerations for patients with locoregionally advanced head and neck cancer with a contraindication to cisplatin. Curr Treat Options Oncol. 2023;24(3):147-161. doi:10.1007/s11864-023-01051-w'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede esperar unas semanas',
      tituloB: 'No espera',
      compensada: 'Ronquera de menos de 4 semanas con catarro, en alguien que no fuma y que traga y respira bien. Aun así se da una fecha: si no cede, se mira la laringe.',
      descompensada: 'Estridor en reposo o no tolerar acostarse: urgencias ahora. Pronto: fumador con ronquera, bulto en el cuello, dolor o dificultad al tragar, dolor de oído con otoscopia normal, sangre en la saliva o pérdida de peso.'
    },
    laboratorio: [
      { prueba: 'Biopsia de la lesión', utilidad: 'Hace el diagnóstico. Ningún análisis de sangre la sustituye.' },
      { prueba: 'Biometría, albúmina y función hepática', utilidad: 'Desnutrición y anemia se corrigen antes de tratar: aumentan las fístulas.' },
      { prueba: 'Creatinina y audiometría', utilidad: 'Antes del cisplatino. Deciden si puede recibirlo.' },
      { prueba: 'TSH', utilidad: 'Basal, y después de forma periódica si hubo radioterapia o cirugía.' },
      { prueba: 'PD-L1 (puntaje combinado, CPS)', utilidad: 'En enfermedad avanzada resecable, recurrente o metastásica: orienta la inmunoterapia.' }
    ],
    no_invasivos: [
      { metodo: 'Laringoscopia flexible', interpretacion: 'En el consultorio, con el paciente despierto. Muestra la lesión y si las cuerdas se mueven.', cutoff: 'Ronquera de 4 semanas o más' },
      { metodo: 'Palpación del cuello', interpretacion: 'Ganglios firmes a los lados. Un bulto lateral duro en un adulto es cáncer hasta demostrar lo contrario.', cutoff: 'En todos' },
      { metodo: 'Laringoscopia directa con anestesia', interpretacion: 'Mide la extensión, toma la biopsia y revisa faringe y esófago alto.', cutoff: 'Antes de decidir el tratamiento' },
      { metodo: 'Prueba de deglución y valoración nutricional', interpretacion: 'Punto de partida. Un oído, una boca y una deglución revisados antes evitan sorpresas después.', cutoff: 'Antes de iniciar' }
    ],
    imagen: [
      { modalidad: 'Tomografía de cuello con contraste', hallazgos: 'Extensión y ganglios. Es más específica para el cartílago (87 % frente a 70 %): si lo ve invadido, es más creíble.' },
      { modalidad: 'Resonancia de cuello', hallazgos: 'Más sensible para el cartílago y mejor para partes blandas. Se altera más con el movimiento.' },
      { modalidad: 'Tomografía de tórax o PET', hallazgos: 'Metástasis y un segundo tumor de pulmón.' },
      { modalidad: 'T1 de cuerda vocal que no toca la comisura anterior', hallazgos: 'La imagen del cuello aporta poco.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por <strong>dónde nace</strong> y <strong>hasta dónde llega</strong>. Lo que más pesa es si la cuerda se mueve y si el tumor atravesó el cartílago. <strong>Temprano:</strong> T1 y T2 sin ganglios. <strong>Avanzado:</strong> T3, T4 o ganglios. Cuerda fija es, por lo menos, T3.',
    escalas: [
      { nombre: 'Ronquera: ¿cuándo ver la laringe? (calculadora disponible)', componentes: 'Semanas · tabaco · datos de alarma · estridor', formula: '4 semanas, o antes con riesgo o alarma.', interpretacion: 'Da el plazo y lo que no se debe hacer mientras.' },
      { nombre: 'Categoría T del tumor (calculadora disponible)', componentes: 'Piso · extensión · movilidad · cartílago', formula: 'La peor característica manda.', interpretacion: 'De T1 a T4b, y lo que implica.' },
      { nombre: 'Vía aérea amenazada por tumor (calculadora disponible)', componentes: 'Signos mayores · signos menores · contexto', formula: 'Un signo mayor basta.', interpretacion: 'Separa lo inmediato de lo que todavía se puede planear.' },
      { nombre: 'Orientación del tratamiento (calculadora disponible)', componentes: 'T · piso · ganglios · función de la laringe · cisplatino', formula: 'Temprano: un tratamiento. Avanzado: combinado.', interpretacion: 'Prepara la conversación; decide el comité.' },
      { nombre: 'Problema con el estoma del cuello (calculadora disponible)', componentes: 'Laringectomía o traqueostomía · qué pasa', formula: 'Laringectomía total: solo respira por el cuello.', interpretacion: 'Primeros pasos al lado de la cama.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Ronquera que no se quita', color: '#7a3b2e',
      figura: 'ronquera',
      definicion: 'Cambio de la voz que persiste. La mayoría es benigna, pero solo se sabe mirando.',
      epidemiologia: 'La laringitis aguda explica cerca de 42 % de las ronqueras, y los tumores malignos de 2 a 3 %. En un centro canadiense, el paciente llegó al especialista 22 meses después de iniciar, en promedio.',
      factores_riesgo: ['Tabaco', 'Alcohol', 'Más de 60 años', 'Intubación o cirugía de cuello o tórax reciente'],
      clinica: '¿Desde cuándo?, ¿fuma o fumó?, ¿traga bien?, ¿le duele el oído?, ¿ha bajado de peso?, ¿usa la voz para trabajar? Palpar el cuello y escuchar si hay estridor.',
      criterios_dx: 'Laringoscopia si dura 4 semanas o más. Antes, si fuma o hay un dato de alarma. En este tema se usa un plazo práctico de 2 semanas para esos casos.',
      dx_diferencial: 'Laringitis, nódulos, pólipos, reflujo, corticoide inhalado, hipotiroidismo y parálisis de una cuerda. Si la cuerda no se mueve y no hay lesión, buscar en el tórax y en la tiroides.',
      tx_medico: 'Reposo relativo de la voz, agua y dejar de fumar mientras llega la cita. Terapia de voz si la causa es funcional.',
      tx_farmacologico: 'No dar antibiótico ni corticoide de forma empírica. El tratamiento del reflujo solo si hay laringitis por reflujo comprobada.',
      criterios_uci: 'Estridor, dificultad para respirar o no poder tragar saliva.',
      criterios_tips: 'No esperar a que «se le quite» en un fumador. No pedir tomografía antes de la laringoscopia.',
      criterios_trasplante: 'Otorrinolaringología, con la duración y el tabaquismo escritos en la referencia.',
      pronostico: 'En una base nacional, un retraso de más de 30 días desde la primera consulta por la voz se asoció con peor supervivencia.',
      algoritmo: ['¿Estridor? Urgencias', '¿Fuma o hay alarma?', 'Referir pronto', 'Si no: esperar hasta 4 semanas', 'Laringoscopia', '¿Cuerda quieta? Tórax y tiroides']
    },
    {
      nombre: 'Riesgo y prevención', color: '#5a6b2e',
      definicion: 'El tabaco y el alcohol causan la mayoría de los casos, y juntos multiplican el riesgo. El virus del papiloma no es una causa importante en la laringe.',
      epidemiologia: 'Cerca de 185 000 casos nuevos al año en el mundo. En el Reino Unido, 4.5 hombres por cada mujer, y tres de cada cuatro casos después de los 60 años.',
      factores_riesgo: ['Tabaco', 'Alcohol', 'Asbesto', 'Lesión previa con displasia', 'Pobreza y acceso tardío'],
      clinica: 'Contar paquetes-año y consumo de alcohol en cada consulta. Preguntar por exposición en el trabajo.',
      tx_medico: 'Dejar de fumar ayuda desde los primeros años: quien fumó tiene 0.38 veces el riesgo de cáncer de laringe de quien sigue fumando. Para cabeza y cuello en conjunto, el riesgo baja a la mitad entre los 5 y los 10 años, y a una quinta parte después de 20.',
      criterios_tips: 'No hay tamizaje para cáncer de laringe en personas sin síntomas. No decirle a un fumador antiguo que «ya para qué».',
      seguimiento_ambulatorio: 'Si cumple los criterios de edad y tabaco, ofrecer la tomografía de pulmón de baja dosis. Están en el tema de Tamizaje oncológico.',
      algoritmo: ['Contar tabaco y alcohol', 'Ofrecer tratamiento para dejarlo', 'Preguntar por la voz', 'Tomografía de pulmón si cumple']
    },
    {
      nombre: 'Mancha blanca en la cuerda vocal', color: '#8a6a2e',
      definicion: 'La leucoplasia es una descripción, no un diagnóstico. Puede ser solo queratosis, displasia o ya un cáncer.',
      epidemiologia: 'Se volvieron malignas 4.5 % de las lesiones sin displasia, 10.9 % con displasia leve, 23.3 % con moderada y 30.5 % con grave. En promedio tardaron 29 meses.',
      factores_riesgo: ['Tabaco', 'Alcohol', 'Displasia moderada o grave'],
      criterios_dx: 'Biopsia. El aspecto no separa con seguridad lo benigno de lo maligno.',
      tx_medico: 'Dejar de fumar y vigilar aunque la biopsia sea benigna.',
      tx_intervencionista: 'Quitar la lesión por la boca cuidando la capa que vibra.',
      criterios_tips: 'No dar de alta con una biopsia sin displasia: una muestra pequeña puede fallar.',
      seguimiento_ambulatorio: 'Laringoscopias repetidas por varios años; el intervalo lo decide otorrinolaringología según el grado.',
      algoritmo: ['Mancha blanca', 'Biopsia', 'Grado de displasia', 'Quitar la lesión', 'Dejar de fumar', 'Vigilar varios años']
    },
    {
      nombre: 'Confirmar y medir la extensión', color: '#3d5a73',
      figura: 'pisos',
      definicion: 'Tres preguntas antes de tratar: qué es, hasta dónde llega y cómo funcionan la voz, la deglución y la respiración.',
      clinica: 'Glotis: ronquera temprana. Supraglotis: dolor al tragar, dolor de oído, voz de «papa caliente» o un bulto en el cuello. Subglotis: es rara y suele dar disnea o estridor.',
      criterios_dx: 'Biopsia obligatoria. T1: un sitio, con la cuerda móvil. T2: pasa a otro piso o la cuerda se mueve menos. T3: cuerda fija, o invade la grasa vecina o la cara interna del cartílago. T4a: atraviesa el cartílago o sale de la laringe. T4b: columna, mediastino o rodea la carótida.',
      laboratorio: 'Biometría, albúmina, creatinina, función hepática y TSH. PD-L1 si se piensa en inmunoterapia.',
      imagen: 'Tomografía o resonancia de cuello con contraste, y tomografía de tórax o PET. Para el cartílago, la resonancia es más sensible y la tomografía más específica: si no concuerdan, se comentan juntas.',
      dx_diferencial: 'Tuberculosis, granulomatosis con poliangeítis, papilomas, amiloidosis y linfoma. Todos exigen biopsia.',
      tx_medico: 'Valorar antes de tratar: nutrición, dientes, deglución, voz, audición, ánimo y apoyo en casa.',
      criterios_uci: 'Obstrucción mayor o sangrado: primero la vía aérea, y la biopsia en el mismo acto.',
      criterios_tips: 'No operar el ganglio del cuello antes de buscar el tumor primario: la punción con aguja basta para empezar.',
      criterios_trasplante: 'Comité de tumores en un centro con volumen alto.',
      algoritmo: ['Laringoscopia', 'Biopsia', 'Imagen de cuello y tórax', '¿Se mueve la cuerda?', '¿Cartílago?', 'Comité de tumores']
    },
    {
      nombre: 'Tumor temprano: T1 y T2', color: '#3f6b52',
      definicion: 'Tumor pequeño, sin ganglios y sin cuerda fija. Se busca curar con un solo tratamiento.',
      clinica: 'Preguntar cuánto depende de su voz, si puede acudir a diario varias semanas y si la boca abre y el cuello se extiende bien.',
      criterios_dx: 'T1 o T2 con cuello negativo en la imagen. En T1a de cuerda vocal sin comisura anterior, la imagen aporta poco.',
      tx_medico: 'Láser por la boca o radioterapia: las dos son válidas. En metaanálisis, el láser conservó más laringes (1.8 % frente a 11.8 % terminó en laringectomía de rescate), pero no hubo sorteo. La voz quedó parecida, aunque con radioterapia se sostiene un poco más el sonido.',
      tx_intervencionista: 'Cuerda vocal: no se trata el cuello, porque solo cerca de 6 % tiene ganglios ocultos. Supraglotis: cerca de 15 % los tiene, así que se tratan los niveles II y III.',
      criterios_tips: 'Evitar sumar cirugía y radioterapia: empeora la función sin mejorar el control.',
      seguimiento_ambulatorio: 'Revisión con laringoscopio cada 2 a 3 meses los primeros 2 años. Si recae, casi siempre se puede rescatar.',
      pronostico: 'Control local a 5 años de 90 a 93 % en T1a y de 85 a 89 % en T1b.',
      algoritmo: ['Un solo tratamiento', '¿Glotis o supraglotis?', 'Láser o radioterapia', 'Supraglotis: tratar el cuello', 'Dejar de fumar', 'Vigilar 5 años']
    },
    {
      nombre: 'Tumor avanzado: conservar o quitar la laringe', color: '#8c2e3a',
      figura: 'decidir',
      definicion: 'T3, T4 o ganglios. La discusión es entre quimiorradioterapia, que conserva el órgano, y laringectomía total, que quita la voz natural.',
      clinica: 'Lo que cuenta es una laringe que funcione. Preguntar si ya aspira, si tiene traqueostomía, cómo están sus pulmones y qué valora más.',
      criterios_dx: 'T3: la supervivencia fue parecida con las dos opciones. T4: fue mejor con laringectomía. Si el tumor salió por el cartílago hacia el cuello, se prefiere la laringectomía.',
      laboratorio: 'Antes del cisplatino: depuración de creatinina y audiometría, además de biometría, magnesio y potasio. No conviene con depuración menor de 50 a 60 mL/min, sordera o zumbido importantes, o neuropatía de grado 2 o más.',
      tx_medico: 'Nutrición, dientes y deglución antes de empezar. Dejar de fumar también durante el tratamiento.',
      tx_farmacologico: 'Cisplatino 100 mg/m² los días 1, 22 y 43 de la radioterapia. El semanal de 40 mg/m² está validado después de cirugía y muchos centros lo usan también de inicio. Si no lo tolera: carboplatino con fluorouracilo, o cetuximab. Después de los 70 años la quimioterapia no mostró beneficio claro.',
      tx_intervencionista: 'Laringectomía total con vaciamiento del cuello. Después: radioterapia si es T3 o T4 o hay varios ganglios (en T3 sin ganglios ni otros datos adversos se valora caso por caso), y quimiorradioterapia si el margen es positivo o el ganglio se rompió. Empezar antes de 6 semanas.',
      criterios_uci: 'Fiebre con neutrófilos bajos, deshidratación por mucositis o vía aérea que se cierra durante la radioterapia.',
      criterios_tips: 'No ofrecer conservar una laringe que ya no protege la vía aérea. No usar la quimioterapia de inducción de rutina fuera de los protocolos de conservación.',
      seguimiento_ambulatorio: 'Con ganglios al inicio, PET a los 3 meses de terminar: si es negativo, se evita operar el cuello.',
      pronostico: 'En un ensayo clásico, a 3 años conservó la laringe 88 % con quimiorradioterapia y 70 % con radioterapia sola, sin diferencia en la supervivencia. A largo plazo hubo más muertes por otras causas con quimiorradioterapia.',
      algoritmo: ['Comité de tumores', '¿Funciona la laringe?', '¿Salió del cartílago?', 'T3: conservar es razonable', 'T4: laringectomía de preferencia', 'PET a los 3 meses']
    },
    {
      nombre: 'Estridor: vía aérea amenazada', color: '#a83232',
      figura: 'viaaerea',
      definicion: 'El tumor cierra el paso del aire. La saturación puede ser normal hasta el final.',
      factores_riesgo: ['Cuerda fija con tumor grande', 'Edema durante o después de la radioterapia', 'Tumor que sangra', 'Síntomas que avanzan en días'],
      clinica: 'Signos mayores: estridor en reposo, uso de músculos accesorios, no tolerar acostarse, desaturación, somnolencia y sangrado con riesgo de aspirar. Menores: voz que empeora, babeo, atragantamiento y disnea de esfuerzo.',
      criterios_dx: 'Es clínico. Un signo mayor basta para actuar. Los signos menores que avanzan se planean hoy, antes de que sea una emergencia.',
      imagen: 'Solo si respira tranquilo acostado. No mandar a tomografía a quien necesita estar sentado.',
      tx_medico: 'Sentado, oxígeno, sin sedantes, y llamar a la vez a otorrinolaringología y anestesia. La adrenalina nebulizada y la dexametasona son práctica común como puente, con poco respaldo en obstrucción por tumor: ganan minutos y no retrasan el procedimiento.',
      tx_intervencionista: 'Traqueostomía despierto, con anestesia local. La intubación despierto con fibroscopio es opción solo con experiencia. Con experiencia y tiempo, reducir el tumor por la boca evitó la traqueostomía en 82 a 93 % de una serie. La cricotirotomía se reserva para salvar la vida: puede atravesar el tumor.',
      criterios_uci: 'Todo caso con un signo mayor.',
      criterios_tips: 'No acostarlo a la fuerza, no sedarlo y no repetir intentos de intubación.',
      criterios_trasplante: 'Quirófano con cirujano presente antes de tocar la vía aérea.',
      algoritmo: ['Sentado y oxígeno', 'Llamar a cirugía y anestesia', 'No sedar', 'Quirófano', 'Traqueostomía despierto', 'Biopsia en el mismo acto']
    },
    {
      nombre: 'Vivir con un estoma: urgencias', color: '#2f6673',
      figura: 'cuello',
      definicion: 'Después de una <strong>laringectomía total</strong> la tráquea sale al cuello y ya no se comunica con la boca. En una <strong>traqueostomía</strong>, la vía por arriba todavía existe.',
      epidemiologia: 'En un hospital universitario, 37 % de los internistas no sabía que un laringectomizado no se puede intubar por la boca.',
      clinica: 'Preguntar o buscar en la pulsera: ¿le quitaron la laringe? Ver si el estoma tiene costra, sangre, cánula o prótesis. Tos al beber indica que la prótesis de voz fuga.',
      criterios_dx: 'Dificultad para respirar en un portador de estoma es obstrucción por moco hasta demostrar lo contrario. Acercar la mano para sentir el aire y pasar una sonda de aspiración.',
      tx_medico: 'Oxígeno en el estoma. En la traqueostomía, también en la cara. Retirar válvula, filtro y cánula interna. Solución salina y aspirar. Si no pasa la sonda, sacar la cánula. Después, ventilar con mascarilla pediátrica sobre el estoma o colocar un tubo en él.',
      tx_intervencionista: 'Prótesis de voz perdida: buscarla con radiografía, porque puede estar en el bronquio. Mantener el trayecto abierto con una sonda para que no se cierre.',
      criterios_uci: 'No pasa la sonda, sangrado por la cánula, prótesis aspirada o traqueostomía de menos de 7 días que se salió.',
      criterios_tips: 'En la laringectomía total, no intubar por la boca, no tapar el estoma y no dar el oxígeno solo en la cara.',
      seguimiento_ambulatorio: 'Filtro de calor y humedad todos los días, protección al bañarse, cánula de repuesto y una identificación que diga «respiro por el cuello».',
      pronostico: 'Las costras y el moco son más molestos los primeros 6 meses.',
      algoritmo: ['¿Le quitaron la laringe?', 'Oxígeno en el cuello', 'Quitar válvula, filtro y cánula interna', 'Aspirar', '¿No pasa? Sacar la cánula', 'Ventilar por el estoma']
    },
    {
      nombre: 'Voz y deglución después del tratamiento', color: '#4a5a7a',
      definicion: 'Perder la laringe no es perder el habla, y conservarla no garantiza que funcione.',
      epidemiologia: 'La prótesis de voz tiene un éxito de hasta 95 % a largo plazo. Más de 60 % desarrolla disfagia después de radioterapia de cabeza y cuello.',
      clinica: 'Preguntar qué come, cuánto tarda, si tose al beber y si ha tenido neumonías. Pesar en cada visita.',
      criterios_dx: 'Disfagia nueva después de una laringectomía total: buscar recaída antes de culpar a la cicatriz. Endoscopia y estudio con contraste.',
      dx_diferencial: 'Recaída, estrechez, fibrosis, candidiasis y boca seca.',
      tx_medico: 'Terapia de deglución antes, durante y después. Hay tres formas de hablar sin laringe: prótesis entre la tráquea y el esófago, voz esofágica y laringe electrónica.',
      tx_intervencionista: 'Dilatar una estrechez. Cambiar la prótesis cuando fuga por el centro, muchas veces por Candida. Si fuga por el borde, el problema es el trayecto.',
      criterios_uci: 'Neumonía por aspiración, no poder tragar saliva o pérdida rápida de peso.',
      criterios_tips: 'No dejar una sonda por comodidad: dejar de tragar empeora la fibrosis.',
      criterios_trasplante: 'Terapia de lenguaje y deglución, y nutrición, desde antes del tratamiento.',
      algoritmo: ['Peso y tos al beber', 'Terapia temprana', '¿Disfagia nueva? Descartar recaída', '¿Fuga la prótesis? Cambiarla', 'Nutrición']
    },
    {
      nombre: 'Fístula y sangrado de la carótida', color: '#6b2e4a',
      definicion: 'La <strong>fístula faringocutánea</strong> deja salir saliva por la herida. Si la saliva baña la carótida en un cuello radiado, la arteria puede romperse.',
      epidemiologia: 'La fístula ocurre en 4 a 58 % según la serie, y entre los días 3 y 14. La rotura de carótida, en 3 a 4.5 % de las cirugías mayores de cabeza y cuello.',
      factores_riesgo: ['Radioterapia previa', 'Albúmina baja', 'Traqueostomía previa', 'Anemia', 'Pérdida de músculo'],
      clinica: 'Fiebre, piel roja y saliva por la herida. Un sangrado pequeño que cede solo puede ser el aviso de una rotura grave.',
      criterios_dx: 'Fístula: clínica, con estudio de contraste o azul en la saliva si hay duda. Cualquier sangrado del cuello, la boca o el estoma en un paciente radiado es de la carótida hasta demostrar lo contrario.',
      imagen: 'Angiotomografía urgente si está estable, y angiografía si se piensa tratar.',
      tx_medico: 'Fístula: ayuno por la boca, alimentación por sonda, curaciones y tratar la infección. Así cierra cerca de 70 %. Revisar la TSH, porque el hipotiroidismo retrasa la cicatrización.',
      tx_intervencionista: 'Fístula que no cierra: colgajo, con éxito de cerca de 90 %. Carótida: comprimir, asegurar la vía aérea y tratar por dentro del vaso, con endoprótesis u oclusión.',
      criterios_uci: 'Todo sangrado, aunque ya haya parado.',
      criterios_tips: 'No explorar la herida ni quitar el coágulo en la cama. No dar de alta un «sangradito» del cuello radiado.',
      pronostico: 'La mortalidad de la rotura posoperatoria ronda el 50 %.',
      algoritmo: ['¿Sangrado? Comprimir', 'Vía aérea y dos vías venosas', 'Radiología intervencionista', '¿Saliva por la herida? Ayuno', 'Nutrición y TSH', 'Colgajo si no cierra']
    },
    {
      nombre: 'Recaída y metástasis', color: '#5a3a7a',
      definicion: 'El tumor vuelve en la laringe o el cuello, o aparece en el pulmón.',
      clinica: 'Dolor de oído, ronquera nueva, dolor al tragar o edema que no cede meses después de la radioterapia.',
      criterios_dx: 'Biopsia. El edema por radioterapia y la recaída se parecen: el PET ayuda a decidir dónde tomar la muestra.',
      laboratorio: 'PD-L1 con el puntaje CPS. TSH, función hepática y glucosa antes de la inmunoterapia.',
      imagen: 'Tomografía o PET de cuello y tórax.',
      tx_medico: 'Hablar de metas desde el inicio e incluir a cuidados paliativos.',
      tx_farmacologico: 'CPS de 1 o más: pembrolizumab 200 mg cada 3 semanas, solo o con platino y fluorouracilo. La quimioterapia se suma si hay mucho tumor o síntomas. CPS menor de 1: platino, fluorouracilo y cetuximab, u opciones con pembrolizumab. Si progresa en los 6 meses después de un platino: nivolumab.',
      tx_intervencionista: 'Recaída local: laringectomía de rescate en la mayoría; en casos elegidos, cirugía parcial o láser. Cerca de 29 % desarrolla fístula después del rescate.',
      criterios_uci: 'Estridor, sangrado, calcio alto o confusión.',
      criterios_tips: 'No repetir biopsias profundas sin necesidad en un cartílago radiado: puede necrosarse.',
      seguimiento_ambulatorio: 'Con inmunoterapia, vigilar tiroides, hígado, colon, pulmón y piel.',
      pronostico: 'Tras una laringectomía de rescate, la supervivencia a 5 años va de 38 a 59 %. En enfermedad metastásica con CPS de 20 o más, la mediana fue de 14.9 meses con pembrolizumab y 10.8 con cetuximab y quimioterapia.',
      algoritmo: ['Síntoma nuevo', 'Laringoscopia e imagen', 'Biopsia', '¿Se puede operar? Rescate', 'Si no: CPS', 'Paliativos desde el inicio']
    },
    {
      nombre: 'Inmunoterapia alrededor de la cirugía', color: '#7a5a2e',
      definicion: 'Desde 2025 se puede dar pembrolizumab antes y después de operar un tumor avanzado resecable con PD-L1 positivo.',
      epidemiologia: 'En el ensayo KEYNOTE-689, con 714 personas, la mediana sin eventos fue de 59.7 meses con pembrolizumab y de 29.6 sin él.',
      criterios_dx: 'Etapa III o IVA que se puede operar y CPS de 1 o más. Es una decisión del comité, antes de programar la cirugía.',
      laboratorio: 'CPS en la biopsia inicial. TSH, función hepática, glucosa y creatinina basales.',
      tx_farmacologico: 'Pembrolizumab cada 3 semanas: 2 dosis antes de la cirugía y 15 después, junto con la radioterapia, y con cisplatino si hay margen positivo o ganglio roto.',
      criterios_uci: 'Diarrea intensa, disnea, debilidad con visión doble o presión baja durante el tratamiento: pensar en toxicidad inmune.',
      criterios_tips: 'No confundirlo con conservar la laringe: el ensayo fue en personas que sí se operaron. No retrasar la cirugía por esperar el fármaco.',
      pronostico: 'A 3 años vivía 69 % con pembrolizumab y 60 % sin él. Los efectos graves fueron parecidos.',
      algoritmo: ['¿Etapa III o IVA operable?', 'CPS', '2 dosis', 'Cirugía', 'Radioterapia con o sin cisplatino', 'Completar 15 dosis']
    },
    {
      nombre: 'Seguimiento por el internista', color: '#3f5a4a',
      figura: 'calendario',
      definicion: 'Después de curar el tumor quedan tres riesgos: que vuelva, que aparezca otro y las secuelas del tratamiento.',
      epidemiologia: 'Después de una laringectomía total, 54 % desarrolló hipotiroidismo en una serie de 128 personas. En pacientes de alto riesgo por tabaco, 6 % tuvo un cáncer de pulmón durante el estudio.',
      clinica: 'Preguntar por voz, dolor de oído, deglución, peso, cansancio, frío, tabaco, alcohol y ánimo. Los sobrevivientes de cáncer de cabeza y cuello tienen una de las tasas de suicidio más altas entre los cánceres.',
      criterios_dx: 'Laringoscopia flexible cada 2 a 3 meses los primeros 2 años, cada 6 meses del tercero al quinto, y cada año después. Imagen si hay síntomas o un hallazgo nuevo.',
      laboratorio: 'TSH de forma periódica. En la serie citada se midió a los 3 a 6 meses y después cada 6 meses.',
      imagen: 'Tomografía de pulmón de baja dosis cada año si cumple los criterios de edad y tabaco.',
      tx_medico: 'Tratar el tabaquismo y el alcohol, cuidar los dientes en boca radiada, vacunar y rehabilitar el hombro si se operó el cuello.',
      tx_farmacologico: 'Levotiroxina si aparece hipotiroidismo; el ajuste está en su tema.',
      criterios_uci: 'Ideas de suicidio, estridor nuevo o cualquier sangrado del cuello.',
      criterios_tips: 'No atribuir el cansancio a «la edad» sin una TSH. No sacar muelas en un hueso radiado sin hablar con el radioterapeuta.',
      algoritmo: ['Laringoscopia en calendario', 'TSH', 'Peso y deglución', 'Tabaco y alcohol', 'Pulmón', 'Preguntar por el ánimo']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En la cabecera de quien tiene un estoma debe leerse, en grande, si le quitaron la laringe. Ese letrero evita el error más grave.',
    parametros: [
      'Respiración, estridor y postura en cada turno',
      'Estoma: moco, costra, sangre y paso de la sonda',
      'Saliva o pus por la herida entre los días 3 y 14',
      'Ingesta, peso y albúmina',
      'Creatinina, magnesio y potasio con cisplatino',
      'Equipo a la mano: aspirador, cánulas de repuesto, dilatador y mascarilla pediátrica'
    ],
    criterios_uci_general: 'Estridor en reposo, no tolerar acostarse, sonda que no pasa por el estoma, cualquier sangrado de un cuello radiado o alteración de la conciencia.',
    criterios_tips_general: 'No sedar a quien tiene estridor. No intubar por la boca a un laringectomizado total. No dar antibiótico ni corticoide a ciegas por una ronquera.',
    criterios_trasplante_general: 'Hoy: estridor, sangrado, prótesis de voz perdida. En 2 semanas: ronquera con tabaco o datos de alarma, y bulto en el cuello. En semanas: ronquera de 4 semanas o más sin otros datos.',
    prevencion: '<strong>Tabaco y alcohol:</strong> tratarlos en cada visita, también después del diagnóstico. <strong>Displasia:</strong> seguirla varios años. <strong>Estoma:</strong> filtro de humedad y material de repuesto. <strong>Boca:</strong> dentista antes de la radioterapia.'
  }
};

export const compCites = {
  'Ronquera que no se quita': { epidemiologia: [4, 5], criterios_dx: [4, 5], tx_farmacologico: [4], tx_medico: [4], factores_riesgo: [2, 5], pronostico: [27] },
  'Riesgo y prevención': { definicion: [2, 7, 9], epidemiologia: [2, 7], factores_riesgo: [2, 6, 7], tx_medico: [8], seguimiento_ambulatorio: [23] },
  'Mancha blanca en la cuerda vocal': { epidemiologia: [6], factores_riesgo: [6], criterios_dx: [6] },
  'Confirmar y medir la extensión': { clinica: [2], criterios_dx: [2, 3], laboratorio: [3, 19, 21], imagen: [2, 3, 10], criterios_trasplante: [3] },
  'Tumor temprano: T1 y T2': { definicion: [1, 2, 3], criterios_dx: [1, 2], tx_medico: [1, 2, 11], tx_intervencionista: [1, 2], criterios_tips: [2], seguimiento_ambulatorio: [2, 3], pronostico: [2] },
  'Tumor avanzado: conservar o quitar la laringe': { clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [28], tx_farmacologico: [2, 3, 28], tx_intervencionista: [1, 3], criterios_tips: [2, 3], seguimiento_ambulatorio: [2, 3], pronostico: [2, 12] },
  'Estridor: vía aérea amenazada': { factores_riesgo: [13], clinica: [13], criterios_dx: [13], tx_intervencionista: [13, 14], criterios_tips: [13] },
  'Vivir con un estoma: urgencias': { definicion: [15], epidemiologia: [15], clinica: [16, 17], criterios_dx: [16], tx_intervencionista: [16, 17], criterios_tips: [15], seguimiento_ambulatorio: [17], pronostico: [17] },
  'Voz y deglución después del tratamiento': { epidemiologia: [18, 22], criterios_dx: [22], tx_medico: [1, 16, 22], tx_intervencionista: [17, 18] },
  'Fístula y sangrado de la carótida': { epidemiologia: [19, 20], factores_riesgo: [19], clinica: [20], criterios_dx: [19, 20], tx_medico: [19], tx_intervencionista: [19, 20], pronostico: [20] },
  'Recaída y metástasis': { criterios_dx: [1, 3], laboratorio: [3], tx_farmacologico: [3, 24], tx_intervencionista: [1], pronostico: [1, 24] },
  'Inmunoterapia alrededor de la cirugía': { definicion: [26], epidemiologia: [25], criterios_dx: [25, 26], laboratorio: [26], tx_farmacologico: [25], pronostico: [25] },
  'Seguimiento por el internista': { epidemiologia: [21, 23], clinica: [9], criterios_dx: [3], laboratorio: [21], imagen: [23], tx_farmacologico: [21] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Llevo dos meses ronco, pero es por el cigarro»', p: 'Cáncer de cuerda vocal', desc: 'Laringoscopia pronto. El tabaco no explica la ronquera: la vuelve sospechosa.' },
  { s: '«Me duele el oído, pero me lo revisaron y está bien»', p: 'Tumor de laringe o faringe', desc: 'El dolor se refiere al oído por el nervio vago. Mirar la garganta.' },
  { s: '«Tengo que dormir sentado porque me ahogo»', p: 'Vía aérea amenazada', desc: 'Otorrinolaringología y anestesia ahora. No acostarlo ni sedarlo.' },
  { s: '«Me salió una bola dura en el cuello, no duele»', p: 'Metástasis en un ganglio', desc: 'Laringoscopia y punción con aguja. No operar el ganglio primero.' },
  { s: '«Toso cada vez que tomo agua», con prótesis de voz', p: 'Prótesis que fuga', desc: 'Espesar líquidos y cambiarla en estos días. Si no está en su sitio, buscarla hoy.' },
  { s: '«Ayer me sangró tantito el cuello y se quitó», con radioterapia previa', p: 'Aviso de rotura de la carótida', desc: 'Urgencias, aunque ya no sangre.' }
];

export const escalaRefs = {
  'Ronquera: ¿cuándo ver la laringe? (calculadora disponible)': [4, 5],
  'Categoría T del tumor (calculadora disponible)': [2],
  'Vía aérea amenazada por tumor (calculadora disponible)': [13],
  'Orientación del tratamiento (calculadora disponible)': [1, 2, 3, 28],
  'Problema con el estoma del cuello (calculadora disponible)': [15, 16, 17]
};
export const escalaCalc = {
  'Ronquera: ¿cuándo ver la laringe? (calculadora disponible)': 'larVoz',
  'Categoría T del tumor (calculadora disponible)': 'larT',
  'Vía aérea amenazada por tumor (calculadora disponible)': 'larVia',
  'Orientación del tratamiento (calculadora disponible)': 'larRuta',
  'Problema con el estoma del cuello (calculadora disponible)': 'larEstoma'
};

export const compGroups = [
  { title: 'Sospechar y confirmar', items: ['Ronquera que no se quita', 'Riesgo y prevención', 'Mancha blanca en la cuerda vocal', 'Confirmar y medir la extensión'] },
  { title: 'Tratar', items: ['Tumor temprano: T1 y T2', 'Tumor avanzado: conservar o quitar la laringe', 'Inmunoterapia alrededor de la cirugía', 'Recaída y metástasis'] },
  { title: 'Urgencias', items: ['Estridor: vía aérea amenazada', 'Vivir con un estoma: urgencias', 'Fístula y sangrado de la carótida'] },
  { title: 'Después', items: ['Voz y deglución después del tratamiento', 'Seguimiento por el internista'] }
];

export const complicacionesIntro = 'Trece fichas en cuatro grupos. Si solo hay tiempo para tres: la ronquera, el estridor y el estoma.';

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

export const diagnosticoIntro = 'El diagnóstico empieza con dos cosas sencillas: preguntar cuánto lleva ronco y mirar la laringe.';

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
  root: { title: 'Sospecha de cáncer de laringe', color: '#7a3b2e', target: 'definicion' },
  branches: [
    { title: 'Estridor en reposo', sub: 'Ahora', color: '#a83232', target: 'complicaciones', leaves: [
      { title: 'Sentado, sin sedar', sub: 'Cirugía y anestesia', color: '#a83232', target: 'complicaciones' },
      { title: 'Traqueostomía despierto', sub: 'En quirófano', color: '#a83232', target: 'complicaciones' }
    ] },
    { title: 'Ronquera', sub: '4 semanas o fumador', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Laringoscopia', sub: 'Y biopsia si hay lesión', color: '#8a6a2e', target: 'diagnostico' },
      { title: 'Cuerda quieta sin lesión', sub: 'Tórax y tiroides', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Cáncer confirmado', sub: 'Comité de tumores', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'T1 y T2', sub: 'Un solo tratamiento', color: '#3f6b52', target: 'complicaciones' },
      { title: 'T3', sub: 'Conservar es razonable', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'T4', sub: 'Laringectomía de preferencia', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 4, 5, 13], laboratorio: [3, 19, 21, 26, 28], no_invasivos: [2, 3, 5], imagen: [2, 3, 10] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [3, 13, 15, 19, 20];
export const figurasDefinicion = ['pisos'];
export const figurasClasificacion = ['etapas'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', TEAL = '#2f6673';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const PIEL = '#e3b994', MUCOSA = '#d98f86', CUERDA = '#f4ead8', CARTILAGO = '#b9c6cf', TUMOR = '#6e1f2a';
// Laringe en corte frontal. cx = eje. tumor = SVG extra que se pinta encima.
const laringe = (cx, y, k, tumor) => `<g transform="translate(${cx} ${y}) scale(${k})">
  <path d="M-58 0 Q-66 70 -54 122 L-40 168 L-40 206 L-22 206 L-22 150 Q-24 132 -8 118 L-8 112 Q-26 108 -28 98 Q-26 90 -12 84 Q-10 74 -22 58 Q-34 34 -34 0 Z" fill="${MUCOSA}"/>
  <path d="M58 0 Q66 70 54 122 L40 168 L40 206 L22 206 L22 150 Q24 132 8 118 L8 112 Q26 108 28 98 Q26 90 12 84 Q10 74 22 58 Q34 34 34 0 Z" fill="${MUCOSA}"/>
  <path d="M-8 111 L-26 109 L-25 124 L-8 119 Z M8 111 L26 109 L25 124 L8 119 Z" fill="${CUERDA}"/>
  <path d="M-60 30 L-52 118" stroke="${CARTILAGO}" stroke-width="9" stroke-linecap="round"/><path d="M60 30 L52 118" stroke="${CARTILAGO}" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="-38" cy="150" rx="7" ry="12" fill="${CARTILAGO}"/><ellipse cx="38" cy="150" rx="7" ry="12" fill="${CARTILAGO}"/>${tumor || ''}</g>`;
// Cuello de perfil. total = laringectomía total (sin comunicación con la boca).
const cuello = (x, total) => `<g transform="translate(${x} 0)">
  <path d="M42 26 Q92 6 134 30 Q158 48 156 92 L150 132 L160 236 L52 236 L58 158 Q28 158 28 138 L30 122 L20 112 L32 92 Q26 58 42 26 Z" fill="${PIEL}"/>
  <path d="M34 104 Q64 100 88 104 Q104 108 104 130 L104 236" fill="none" stroke="#c0776d" stroke-width="13" stroke-linejoin="round"/>
  ${total ? '<path d="M56 190 Q76 188 80 204 L80 236" fill="none" stroke="#9fd0df" stroke-width="13"/>' : '<path d="M97 132 Q80 146 80 168 L80 236" fill="none" stroke="#9fd0df" stroke-width="13"/><path d="M52 192 L80 192" stroke="#9fd0df" stroke-width="12"/>'}
  <path d="M8 191 H42" stroke="${TEAL}" stroke-width="4"/><path d="M40 183 L53 191 L40 199 Z" fill="${TEAL}"/>
  ${total ? `<path d="M4 90 L20 106 M20 90 L4 106" stroke="${ROJO}" stroke-width="4" stroke-linecap="round"/>` : `<path d="M-2 104 H12" stroke="${TEAL}" stroke-width="4"/><path d="M10 96 L22 104 L10 112 Z" fill="${TEAL}"/>`}</g>`;

export const figuras = {
  'pisos': {
    titulo: 'Los tres pisos de la laringe',
    fuente: 'Guía del Reino Unido 2016 y guía coreana 2025 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 250" role="img" aria-labelledby="lar-p-t lar-p-d">
      <title id="lar-p-t">Supraglotis, glotis y subglotis</title>
      <desc id="lar-p-d">Corte frontal. Supraglotis: síntomas tardíos y ganglios ocultos en 15 por ciento de los tumores tempranos. Glotis: ronquera temprana y ganglios en 6 por ciento. Subglotis: rara, da disnea.</desc>
      ${laringe(84, 18, 1.05)}
      <path d="M150 122 H470 M150 156 H470" stroke="var(--line)" stroke-dasharray="4 4"/>
      <text x="170" y="42" font-size="15.5" font-weight="700" fill="${ROJO}">Supraglotis</text>
      <text x="170" y="63" font-size="13.5" fill="var(--ink)">Avisa tarde: dolor al tragar, dolor de oído</text>
      <text x="170" y="83" font-size="13.5" fill="var(--ink-dim)">T1 y T2: 15 % con ganglios ocultos</text>
      <text x="170" y="138" font-size="15.5" font-weight="700" fill="${VERDE}">Glotis</text><text x="222" y="138" font-size="13.5" fill="var(--ink)">Ronquera temprana. 6 % con ganglios</text>
      <text x="170" y="184" font-size="15.5" font-weight="700" fill="${AZUL}">Subglotis</text>
      <text x="170" y="205" font-size="13.5" fill="var(--ink)">Rara. Da disnea o estridor</text>
    </svg>`
  },
  'etapas': {
    titulo: 'De T1 a T4: qué cambia',
    fuente: 'Guía del Reino Unido 2016 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="lar-e-t lar-e-d">
      <title id="lar-e-t">Categorías T del tumor de cuerda vocal</title>
      <desc id="lar-e-d">T1: en la cuerda, que se mueve. T2: pasa a otro piso o la cuerda se mueve menos. T3: cuerda fija. T4: atraviesa el cartílago.</desc>
      ${laringe(60, 8, 0.72, `<ellipse cx="-13" cy="113" rx="9" ry="7" fill="${TUMOR}"/>`)}
      ${laringe(180, 8, 0.72, `<ellipse cx="-18" cy="100" rx="13" ry="25" fill="${TUMOR}"/>`)}
      ${laringe(300, 8, 0.72, `<ellipse cx="-26" cy="106" rx="24" ry="32" fill="${TUMOR}"/>`)}
      ${laringe(420, 8, 0.72, `<ellipse cx="-42" cy="104" rx="38" ry="38" fill="${TUMOR}"/>`)}
      ${[['T1', 'Se mueve', VERDE], ['T2', 'Otro piso', AMBAR], ['T3', 'Cuerda fija', '#a0522d'], ['T4', 'Cruza cartílago', ROJO]].map(([a, b, c], i) => { const x = 60 + i * 120; return `<rect x="${x - 55}" y="170" width="110" height="52" rx="7" fill="${c}"/><text x="${x}" y="191" font-size="15.5" font-weight="700" fill="#fff" text-anchor="middle">${a}</text><text x="${x}" y="211" font-size="13" fill="#fff" text-anchor="middle">${b}</text>`; }).join('')}
    </svg>`
  },
  'ronquera': {
    titulo: 'Ronquera: cuánto se puede esperar',
    fuente: 'Revisión de 2015 y estudio de 2020 (dibujo propio). El plazo de 2 semanas es práctico.',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="lar-v-t lar-v-d">
      <title id="lar-v-t">Plazos para ver la laringe</title>
      <desc id="lar-v-d">Estridor: ahora. Fumador o dato de alarma: en 2 semanas. Sin riesgo y menos de 4 semanas: esperar con fecha. 4 semanas o más: laringoscopia.</desc>
      ${caja(4, 52, 'Ahora', 'Estridor, no tolera acostarse', ROJO)}
      ${caja(62, 52, 'Pronto, en 2 semanas', 'Fuma, bulto en el cuello, dolor de oído, sangre', AMBAR)}
      ${caja(120, 52, '4 semanas o más', 'Laringoscopia, aunque no fume', AZUL)}
      ${caja(178, 52, 'Menos de 4 semanas, sin riesgo', 'Esperar con fecha. Sin antibiótico ni corticoide', VERDE)}
    </svg>`
  },
  'decidir': {
    titulo: 'Tumor avanzado: qué inclina la balanza',
    fuente: 'Guías de 2016, 2021 y 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="lar-d-t lar-d-d">
      <title id="lar-d-t">Conservar o quitar la laringe</title>
      <desc id="lar-d-d">A favor de conservar: T3, laringe que funciona, tolera cisplatino y puede acudir a seguimiento. A favor de laringectomía: T4 que cruza el cartílago, aspira o tiene traqueostomía, recaída tras radioterapia, no podrá acudir a seguimiento.</desc>
      <rect x="6" y="4" width="230" height="34" rx="6" fill="${VERDE}"/><text x="121" y="26" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">Conservar</text>
      <rect x="244" y="4" width="230" height="34" rx="6" fill="${ROJO}"/><text x="359" y="26" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">Laringectomía</text>
      ${[['T3', 'T4 que cruza el cartílago'], ['La laringe funciona', 'Aspira o ya tiene estoma'], ['Tolera cisplatino', 'Recae tras radioterapia'], ['Puede venir a revisión', 'Difícil seguirlo de cerca']].map(([a, b], i) => { const y = 44 + i * 42; return `<text x="14" y="${y + 25}" font-size="13.5" fill="var(--ink)">${a}</text><text x="252" y="${y + 25}" font-size="13.5" fill="var(--ink)">${b}</text><line x1="6" y1="${y + 40}" x2="474" y2="${y + 40}" stroke="var(--line)"/>`; }).join('')}
    </svg>`
  },
  'viaaerea': {
    titulo: 'Estridor por tumor: qué sí y qué no',
    fuente: 'Guía brasileña de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="lar-a-t lar-a-d">
      <title id="lar-a-t">Vía aérea amenazada</title>
      <desc id="lar-a-d">Sí: sentado con oxígeno, llamar a cirugía y anestesia, quirófano, traqueostomía despierto. No: acostarlo, sedarlo, tomografía primero, repetir intubaciones.</desc>
      <rect x="6" y="4" width="230" height="34" rx="6" fill="${VERDE}"/><text x="121" y="26" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">Sí</text>
      <rect x="244" y="4" width="230" height="34" rx="6" fill="${ROJO}"/><text x="359" y="26" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">No</text>
      ${[['Sentado, con oxígeno', 'Acostarlo a la fuerza'], ['Cirugía y anestesia juntas', 'Sedarlo «para que coopere»'], ['Quirófano', 'Tomografía primero'], ['Traqueostomía despierto', 'Repetir intubaciones']].map(([a, b], i) => { const y = 44 + i * 42; return `<text x="14" y="${y + 25}" font-size="13.5" fill="var(--ink)">${a}</text><text x="252" y="${y + 25}" font-size="13.5" fill="var(--ink)">${b}</text><line x1="6" y1="${y + 40}" x2="474" y2="${y + 40}" stroke="var(--line)"/>`; }).join('')}
    </svg>`
  },
  'cuello': {
    titulo: 'Dos estomas que parecen iguales',
    fuente: 'Estudio de seguridad de 2010 y revisión de 2009 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 316" role="img" aria-labelledby="lar-n-t lar-n-d">
      <title id="lar-n-t">Traqueostomía y laringectomía total</title>
      <desc id="lar-n-d">Traqueostomía: el aire puede entrar por la boca y por el cuello; oxígeno en los dos. Laringectomía total: la tráquea termina en el cuello y no hay paso desde la boca; oxígeno solo sirve en el cuello.</desc>
      ${cuello(28, false)}${cuello(272, true)}
      <text x="126" y="260" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Traqueostomía</text>
      <text x="126" y="281" font-size="13.5" fill="var(--ink)" text-anchor="middle">Aire por boca y cuello</text>
      <text x="126" y="301" font-size="13.5" fill="${TEAL}" font-weight="700" text-anchor="middle">Oxígeno en los dos</text>
      <text x="362" y="260" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Laringectomía total</text>
      <text x="362" y="281" font-size="13.5" fill="var(--ink)" text-anchor="middle">Aire solo por el cuello</text>
      <text x="362" y="301" font-size="13.5" fill="${ROJO}" font-weight="700" text-anchor="middle">No intubar por la boca</text>
    </svg>`
  },
  'calendario': {
    titulo: 'Calendario después del tratamiento',
    fuente: 'Guía ESMO panasiática 2021 y estudio de tiroides de 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="lar-k-t lar-k-d">
      <title id="lar-k-t">Seguimiento</title>
      <desc id="lar-k-d">Años 1 y 2: laringoscopia cada 2 a 3 meses. Años 3 a 5: cada 6 meses. Después: cada año. TSH periódica y tomografía de pulmón cada año si cumple criterios.</desc>
      ${caja(4, 52, 'Años 1 y 2', 'Laringoscopia cada 2 a 3 meses', ROJO)}
      ${caja(62, 52, 'Años 3 a 5', 'Laringoscopia cada 6 meses', AMBAR)}
      ${caja(120, 52, 'Después', 'Laringoscopia cada año', VERDE)}
      ${caja(178, 52, 'En todos', 'TSH, peso, tabaco y ánimo. Pulmón si cumple', AZUL)}
    </svg>`
  }
};
