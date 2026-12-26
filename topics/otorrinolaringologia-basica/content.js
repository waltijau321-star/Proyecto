// topics/otorrinolaringologia-basica/content.js - Otorrinolaringología básica para el internista: senos paranasales, oído y vértigo.
// Temas vecinos: el detalle del vértigo está en `vertigo-sindrome-vestibular`; la rinitis, en `rinitis-alergica`; el zóster ótico, en
//   `infecciones-herpesvirus`; la mucormicosis, en `micosis-endemicas-oportunistas`; la meningitis, en `meningoencefalitis-infecciosa`;
//   los pólipos con asma y aspirina, en `asma`. La laberintitis tendrá su propio tema.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] guía de sinusitis 2015 (en Bibliografia/), [4] complicaciones orbitarias 2026, [5] otitis media en urgencias,
//   [6] otitis media con daño del oído interno, [7] meningitis por otitis, [22] y [23] otitis media y sus complicaciones, [8] derrame en adultos, [9] otitis media crónica, [12] otitis externa,
//   [15] y [16] otitis externa necrosante, [17] cerumen, [18] sordera súbita 2026, [19] y [20] vértigo.
//   Solo resumen: [2] Cochrane 2018, [10] y [11] Cochrane 2025, [13] y [14] revisiones de otitis externa.
//   [3] y [21] fichas técnicas en DailyMed: de ahí salen las dosis de amoxicilina, gotas y doxiciclina.
// Avisos:
//   - Hay una edición 2025 de [1] (doi:10.1002/ohn.1344) que no es de acceso abierto: no se leyó ni se cita.
//   - [2] concluye que no hay lugar para el antibiótico en la sinusitis aguda no complicada; [1] deja elegir entre esperar 7 días o tratar. Se dicen las dos.
//   - No se halló una guía abierta de otitis media aguda en adultos: los criterios de [22] nacieron en niños. La elección del antibiótico sale de su ficha técnica y así se dice en la ficha.
//   - Prednisolona en la sordera súbita: [18] cita 1 mg/kg con máximo de 60 mg, y a la vez pide individualizar ese tope.

export const meta = {
  id: 'otorrinolaringologia-basica',
  titulo: 'Otorrinolaringología básica',
  accent: '#7a5540'
};

export const definicionText = `<p style="margin:0 0 14px;">Tres motivos de consulta reúnen casi todo: <strong>cara congestionada con moco espeso</strong>, <strong>oído que duele, supura o no oye</strong>, y <strong>vértigo</strong>. La mayoría se resuelve sin especialista y muchas veces sin antibiótico.</p>
<p style="margin:0 0 14px;">El trabajo del internista es doble: <strong>no tratar de más</strong> lo que se cura solo, y <strong>no dejar pasar</strong> lo que quita la vista, el oído o la vida.</p>
<p style="margin:0;">Cinco cuadros no esperan: <strong>ojo hinchado o que ve doble</strong> con sinusitis, <strong>otitis con dolor de cabeza intenso, confusión o cara paralizada</strong>, <strong>dolor de oído nocturno en una persona con diabetes</strong>, <strong>sordera de un oído en horas</strong> y <strong>vértigo que no deja caminar</strong>.</p>`;
export const definicionCite = [1, 4, 5, 16, 18];

export const bibliografia = [
  'Rosenfeld RM, Piccirillo JF, Chandrasekhar SS, Brook I, Ashok Kumar K, Kramper M, et al. Clinical practice guideline (update): adult sinusitis. Otolaryngol Head Neck Surg. 2015;152(2 Suppl):S1-S39. doi:10.1177/0194599815572097',
  'Lemiengre MB, van Driel ML, Merenstein D, Liira H, Mäkelä M, De Sutter AI. Antibiotics for acute rhinosinusitis in adults. Cochrane Database Syst Rev. 2018;9(9):CD006089. doi:10.1002/14651858.CD006089.pub5',
  'National Library of Medicine. DailyMed: prescribing information for oral amoxicillin, amoxicillin-clavulanate and doxycycline. Consulted 25 Dec 2026. https://dailymed.nlm.nih.gov',
  'Vinciguerra A, Rampinelli V, Turri-Zanoni M, Ferrari M, Valentini M, Arosio AD, et al. Orbital complications of acute rhinosinusitis in adulthood: predictors of outcome and management. Laryngoscope. 2026;136(5):2073-2081. doi:10.1002/lary.70309',
  'Ren Y, Sethi RKV, Stankovic KM. Acute otitis media and associated complications in United States emergency departments. Otol Neurotol. 2018;39(8):1005-1011. doi:10.1097/MAO.0000000000001929',
  'Dogan S, Huber AM, Röösli C. Treatment of acute otitis media with inner ear involvement in adults. J Clin Med. 2023;12(24):7590. doi:10.3390/jcm12247590',
  'Marom T, Shemesh S, Habashi N, Gluck O, Tamir SO. Adult otogenic meningitis in the pneumococcal conjugated vaccines era. Int Arch Otorhinolaryngol. 2020;24(2):e175-e181. doi:10.1055/s-0039-1697995',
  'Sogebi OA, Oyewole EA. Prevalence and co-morbidities of adult-onset otitis media with effusion. J West Afr Coll Surg. 2022;12(1):76-82. doi:10.4103/jwas.jwas_107_22',
  'Khairkar M, Deshmukh P, Maity H, Deotale V. Chronic suppurative otitis media: a comprehensive review of epidemiology, pathogenesis, microbiology, and complications. Cureus. 2023;15(8):e43729. doi:10.7759/cureus.43729',
  'Brennan-Jones CG, Head K, Chong LY, Daw J, Veselinović T, Schilder AG, et al. Topical antibiotics for chronic suppurative otitis media. Cochrane Database Syst Rev. 2025;6(6):CD013051. doi:10.1002/14651858.CD013051.pub3',
  'Chong LY, Head K, Webster KE, Daw J, Strobel NA, Richmond PC, et al. Topical versus systemic antibiotics for chronic suppurative otitis media. Cochrane Database Syst Rev. 2025;6(6):CD013053. doi:10.1002/14651858.CD013053.pub3',
  'Smith ME, Hardman JC, Mehta N, Jones GH, Mandavia R, Anderson C, et al. Acute otitis externa: consensus definition, diagnostic criteria and core outcome set development. PLoS One. 2021;16(5):e0251395. doi:10.1371/journal.pone.0251395',
  'Wiegand S, Berner R, Schneider A, Lundershausen E, Dietz A. Otitis externa. Dtsch Arztebl Int. 2019;116(13):224-234. doi:10.3238/arztebl.2019.0224',
  'Ellis J, De La Lis A, Rosen E, Simpson MTW, Beyea MM, Beyea JA. Approach to otitis externa. Can Fam Physician. 2024;70(10):617-623. doi:10.46747/cfp.7010617',
  'Lodhi S, Dodgson K, Dykes M, Vishwanath V, Bazaz R, Mathur S, et al. Diagnostic criteria and core outcome set development for necrotising otitis externa: the COSNOE Delphi consensus study. J Laryngol Otol. 2024;138(9):913-920. doi:10.1017/S0022215124000513',
  'Costa MB, Onishi ET. Necrotizing otitis externa: a proposal for diagnostic and therapeutic approach. Int Arch Otorhinolaryngol. 2023;27(4):e706-e712. doi:10.1055/s-0042-1758719',
  'Horton GA, Simpson MTW, Beyea MM, Beyea JA. Cerumen management: an updated clinical review and evidence-based approach for primary care physicians. J Prim Care Community Health. 2020;11:2150132720904181. doi:10.1177/2150132720904181',
  'Bahmad F Jr, Hamerschmidt R, Tsuji RK, Castilho AM, Sampaio ALL, Rangel D, et al. Clinical practice guideline: sudden hearing loss - the Brazilian taskforce (ABORL/SBO) 2026. Braz J Otorhinolaryngol. 2026;93(1):101903. doi:10.1016/j.bjorl.2026.101903',
  'Vanni S, Vannucchi P, Pecci R, Pepe G, Paciaroni M, Pavellini A, et al. Consensus paper on the management of acute isolated vertigo in the emergency department. Intern Emerg Med. 2024;19(5):1181-1202. doi:10.1007/s11739-024-03664-x',
  'Tarnutzer AA, Kerkeni H, Diener S, Kalla R, Candreia C, Piantanida R, et al. Diagnosis and treatment of vertigo and dizziness: interdisciplinary guidance paper for clinical practice. HNO. 2025;73(Suppl 3):357-369. doi:10.1007/s00106-025-01599-z',
  'National Library of Medicine. DailyMed: prescribing information for otic ciprofloxacin-dexamethasone, ofloxacin, and neomycin-polymyxin B-hydrocortisone. Consulted 25 Dec 2026. https://dailymed.nlm.nih.gov',
  'Schilder AGM, Chonmaitree T, Cripps AW, Rosenfeld RM, Casselbrant ML, Haggard MP, et al. Otitis media. Nat Rev Dis Primers. 2016;2(1):16063. doi:10.1038/nrdp.2016.63',
  'Schmutzler L, Santer M, Dejaco D, Hofauer B, Schmutzhard J. Komplikationen der akuten Otitis media. HNO. 2026;74(8):554-562. doi:10.1007/s00106-026-01788-4'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele curarse solo o con poco',
      tituloB: 'Lo que no puede esperar',
      compensada: 'Catarro de menos de 10 días que va mejorando, aunque el moco sea amarillo. Oído tapado después de un resfriado. Cerumen. Conducto que duele al jalar la oreja, sin fiebre. Vértigo de segundos al girar en la cama.',
      descompensada: 'Ojo hinchado, desplazado o que ve doble. Dolor de cabeza intenso, rigidez de nuca o confusión. Hinchazón detrás de la oreja. Cara paralizada. Dolor de oído que despierta en una persona con diabetes. Sordera de un oído en menos de 3 días. Vértigo con marcha imposible.'
    },
    laboratorio: [
      { prueba: 'Ninguno en la sinusitis o la otitis sin complicaciones', utilidad: 'El diagnóstico es clínico. El cultivo de nariz no distingue virus de bacteria.' },
      { prueba: 'Cultivo de la secreción del oído', utilidad: 'En la otitis externa necrosante, siempre. En la otitis crónica, si no responde.' },
      { prueba: 'Velocidad de sedimentación y proteína C reactiva', utilidad: 'En la otitis externa necrosante sirven para seguir la respuesta. Normales no la descartan.' },
      { prueba: 'Glucosa y hemoglobina glucosilada', utilidad: 'En toda otitis externa grave o que no cede.' }
    ],
    no_invasivos: [
      { metodo: 'Otoscopia', interpretacion: 'Tímpano abombado y rojo: otitis media aguda. Nivel o burbujas sin dolor: derrame. Perforación con pus: otitis crónica. Conducto hinchado: otitis externa.', cutoff: 'Limpiar el cerumen si no deja ver' },
      { metodo: 'Diapasón: Weber y Rinne', interpretacion: 'Weber hacia el oído sordo: falla la conducción. Weber hacia el oído sano: falla el nervio o la cóclea.', cutoff: 'Oído sordo con Weber al lado sano: urgencia' },
      { metodo: 'Audiometría', interpretacion: 'Confirma el tipo de sordera y su grado.', cutoff: 'Sordera súbita: cuanto antes, máximo 14 días' },
      { metodo: 'Rinoscopia o endoscopia nasal', interpretacion: 'Pus, edema o pólipos en el meato medio.', cutoff: 'Necesaria para llamar crónica a una sinusitis' }
    ],
    imagen: [
      { modalidad: 'Sinusitis aguda sin complicación', hallazgos: 'No pedir radiografía ni tomografía. No distinguen virus de bacteria, y muchas personas sanas las tienen alteradas.' },
      { modalidad: 'Tomografía con contraste', hallazgos: 'Sospecha de complicación en el ojo, el cráneo o la mastoides.' },
      { modalidad: 'Tomografía de peñasco', hallazgos: 'Otitis externa necrosante y otitis crónica con sospecha de colesteatoma.' },
      { modalidad: 'Resonancia', hallazgos: 'Extensión intracraneal, sordera súbita ya confirmada (busca schwannoma) y sospecha de tumor.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La sinusitis se clasifica por su <strong>duración</strong>: aguda, hasta 4 semanas; crónica, 12 semanas o más; recurrente, 4 o más episodios bacterianos al año con curación entre ellos. La otitis se clasifica por el <strong>sitio</strong> (conducto u oído medio) y por el <strong>estado del tímpano</strong>.',
    escalas: [
      { nombre: 'Sinusitis: ¿viral o bacteriana? (calculadora disponible)', componentes: 'Moco purulento · obstrucción o dolor · días · evolución', formula: 'Bacteriana: 10 días sin mejorar, o mejora y recae.', interpretacion: 'El color del moco y la fiebre, por sí solos, no deciden.' },
      { nombre: 'Oído que duele o supura (calculadora disponible)', componentes: 'Conducto · tímpano · secreción · riesgos', formula: 'Primero el sitio, después el tímpano.', interpretacion: 'Detecta la otitis externa necrosante y las complicaciones.' },
      { nombre: 'Weber y Rinne (calculadora disponible)', componentes: 'Oído sordo · Weber · Rinne', formula: 'Conductiva o neurosensorial.', interpretacion: 'La neurosensorial súbita se trata como urgencia.' },
      { nombre: 'Prednisolona en la sordera súbita (calculadora disponible)', componentes: 'Peso · días desde el inicio · riesgos', formula: '1 mg/kg al día, tope habitual de 60 mg.', interpretacion: 'Mejor en las primeras 2 semanas.' },
      { nombre: 'Gotas para el oído (calculadora disponible)', componentes: 'Diagnóstico · tímpano · inmunidad', formula: 'Tímpano roto o dudoso: solo quinolona.', interpretacion: 'Evita las gotas que dañan el oído interno.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Rinosinusitis aguda viral', color: '#3f6b52',
      figura: 'evolucion',
      definicion: 'Inflamación de la nariz y los senos por un catarro. Moco espeso con nariz tapada, dolor o presión en la cara, durante menos de 10 días y sin empeorar.',
      epidemiologia: 'Un adulto tiene de 2 a 5 catarros al año. Solo de 0,5 a 2 % se complica con una infección bacteriana.',
      clinica: 'Lo peor llega entre el día 2 y el 3. Después baja poco a poco, y puede durar más de 14 días. El moco amarillo o verde es parte de la evolución normal.',
      criterios_dx: 'Moco purulento con obstrucción nasal, dolor o presión en la cara, por menos de 10 días y sin empeorar. Dolor de cara sin moco purulento no es sinusitis: pensar en migraña o en una muela.',
      dx_diferencial: 'La migraña es la causa más frecuente de la «sinusitis» que se repite sin moco. La rinitis alérgica da comezón y agua transparente.',
      tx_medico: 'Explicar cuánto dura y qué datos obligan a volver. Lavado nasal con solución salina.',
      tx_farmacologico: 'Paracetamol o ibuprofeno para el dolor. Corticoide nasal, con beneficio pequeño. Descongestivo nasal por pocos días. Sin antibiótico.',
      criterios_tips: 'No dar antibiótico «por si acaso». No pedir radiografía. No usar corticoide oral ni antihistamínico de rutina.',
      algoritmo: ['¿Moco purulento?', '¿Obstrucción o dolor de cara?', '¿Cuántos días lleva?', '¿Mejora o empeora?', '¿Ojo, cabeza o nuca?', 'Alivio y fecha para volver']
    },
    {
      nombre: 'Rinosinusitis aguda bacteriana', color: '#8a6a2e',
      figura: 'evolucion',
      definicion: 'Infección bacteriana de los senos, casi siempre después de un catarro. Neumococo y Haemophilus influenzae son los más frecuentes.',
      criterios_dx: 'Dos formas de reconocerla: 10 días o más sin ninguna mejoría, o empeoramiento dentro de los primeros 10 días después de haber mejorado. La fiebre acierta solo en la mitad de los casos.',
      tx_medico: 'Dos caminos válidos, que se deciden con la persona: esperar hasta 7 días con alivio de síntomas, si puede volver; o dar antibiótico desde el inicio. Sirve dar la receta con la indicación de usarla solo si no mejora en 7 días o si empeora.',
      tx_farmacologico: 'Amoxicilina, con o sin clavulanato, de 5 a 10 días. Amoxicilina: 500 mg cada 8 h u 875 mg cada 12 h. Con clavulanato (875 mg cada 12 h) si usó antibiótico en el último mes, tiene más de 65 años, diabetes, defensas bajas o un cuadro grave. Alergia a penicilina: doxiciclina, 100 mg cada 12 h el primer día y luego 100 mg al día.',
      criterios_tips: 'No usar macrólidos ni trimetoprima con sulfametoxazol: hay mucha resistencia. Las quinolonas quedan para la alergia a penicilina sin otra opción.',
      pronostico: 'Con placebo mejora 86 % en 7 a 15 días; con antibiótico, 91 %. Hay que tratar de 11 a 15 personas para que una más mejore, y a unas 8 para causar un efecto adverso. Cochrane concluye que no hay lugar para el antibiótico en los casos sin complicaciones.',
      dx_diferencial: 'Un solo lado con mal olor: muela infectada, cuerpo extraño o tumor.',
      algoritmo: ['¿10 días sin mejorar, o recaída?', '¿Complicación? Tomografía y referir', '¿Puede volver? Esperar 7 días', 'Antibiótico: amoxicilina', 'Revisar a los 7 días', 'Sin mejoría: confirmar y cambiar']
    },
    {
      nombre: 'Sinusitis que no mejora en 7 días', color: '#8c4a2e',
      definicion: 'Falla del manejo inicial: empeora en cualquier momento o sigue igual 7 días después del diagnóstico.',
      criterios_dx: 'Volver a comprobar que cumple los criterios. Mejorar despacio no es fracaso. Los altibajos de las primeras 48 a 72 horas tampoco.',
      tx_farmacologico: 'Si estaba en espera: iniciar amoxicilina, con o sin clavulanato. Si ya tomaba antibiótico: cambiarlo. De amoxicilina, pasar a amoxicilina con clavulanato en dosis alta (2 g cada 12 h), doxiciclina o una quinolona respiratoria.',
      imagen: 'Tomografía si se sospecha complicación u otro diagnóstico.',
      dx_diferencial: 'Migraña, dolor dental, rinitis alérgica, tumor, sinusitis por hongos y cuerpo extraño.',
      criterios_uci: 'Ojo hinchado, visión doble, dolor de cabeza intenso, rigidez de nuca o confusión: urgencias.',
      criterios_trasplante: 'Otorrinolaringología si falla el segundo antibiótico, si es de un solo lado o si las defensas están bajas.',
      algoritmo: ['¿Cumple criterios?', '¿Complicación?', '¿Tomó bien el fármaco?', 'Iniciar o cambiar antibiótico', 'Otro diagnóstico', 'Referir']
    },
    {
      nombre: 'Complicación en el ojo o en el cráneo', color: '#8c2e3a',
      figura: 'orbita',
      definicion: 'La infección pasa del seno al ojo o a la cabeza. El etmoides suele llegar a la órbita; el frontal, al cráneo.',
      factores_riesgo: ['Defensas bajas', 'Diabetes', 'Drenaje de los senos alterado', 'Sinusitis frontal o esfenoidal', 'Trauma o cirugía de la cara'],
      clinica: 'Preguntar y explorar: ¿duele al mover el ojo?, ¿ve doble?, ¿distingue bien los colores?, ¿hay protrusión? Buscar rigidez de nuca, somnolencia y debilidad.',
      criterios_dx: 'Celulitis preseptal: párpado rojo e hinchado, con ojo que se mueve y ve bien. Celulitis orbitaria: dolor al mover, visión doble, ojo saltón o baja de visión. La exploración no predice si hay absceso: se necesita imagen.',
      imagen: 'Tomografía con contraste de senos y órbitas. Resonancia si hay sospecha dentro del cráneo o en el seno cavernoso.',
      tx_medico: 'Hospitalizar, revisión por oftalmología y otorrinolaringología el mismo día, y vigilar la visión varias veces al día. El corticoide nasal se asoció a mejor resolución.',
      tx_farmacologico: 'Antibiótico intravenoso. En la serie más grande de adultos, lo más usado fue ceftriaxona con metronidazol, amoxicilina con clavulanato y ampicilina con sulbactam. Ajustar a la flora local.',
      tx_intervencionista: 'En adultos se opera más que en niños: cerca de 87 % de los abscesos y 69 % de las celulitis orbitarias de esa serie. Suele hacerse por endoscopia nasal.',
      pronostico: 'De 213 adultos, quedaron 4 con visión doble y 5 con pérdida de visión permanentes. La trombosis del seno cavernoso es rara, con mortalidad de 20 a 30 %.',
      criterios_uci: 'Baja de visión, pupila que no responde, varios nervios craneales afectados, crisis o alteración de la conciencia.',
      algoritmo: ['Agudeza visual y pupilas', 'Movimiento del ojo', 'Nuca y conciencia', 'Antibiótico intravenoso', 'Tomografía con contraste', 'Oftalmología y otorrino hoy']
    },
    {
      nombre: 'Rinosinusitis crónica y recurrente', color: '#4a5a73',
      definicion: 'La crónica es una inflamación que dura 12 semanas o más. No es una infección que faltó tratar.',
      criterios_dx: 'Dos o más de estos síntomas por 12 semanas: moco purulento, nariz tapada, dolor o presión en la cara, menos olfato. Y además inflamación vista en la rinoscopia, la endoscopia o la tomografía. Recurrente: 4 o más episodios bacterianos al año, sin síntomas entre ellos.',
      imagen: 'Tomografía sin contraste si la endoscopia no aclara el caso o si se piensa operar.',
      complementarios: 'Buscar asma, alergia, defensas bajas, fibrosis quística y trastornos de los cilios. La inmunoglobulina baja se busca si se repite o no responde.',
      dx_diferencial: 'Pólipo de un solo lado: descartar tumor. Costras y sangrado: vasculitis.',
      tx_medico: 'Lavado nasal abundante a diario: sirve más que el aerosol salino.',
      tx_farmacologico: 'Corticoide nasal diario, al menos de 8 a 12 semanas antes de juzgarlo. No usar antifúngicos, ni tópicos ni orales.',
      tx_intervencionista: 'Cirugía endoscópica si no mejora con tratamiento bien hecho. En personas con asma, mejora también su control.',
      criterios_trasplante: 'Otorrinolaringología: pólipos, síntomas de un solo lado, sangrado o falla del tratamiento. Los pólipos con asma tienen fármacos propios, en el tema Asma.',
      algoritmo: ['¿12 semanas o más?', '¿Dos síntomas?', 'Ver la inflamación', '¿Pólipos? ¿Un lado?', 'Buscar asma', 'Lavado y corticoide nasal']
    },
    {
      nombre: 'Otitis media aguda en el adulto', color: '#8c3a3a',
      figura: 'oidos',
      definicion: 'Infección del oído medio, casi siempre después de un catarro. En el adulto es menos frecuente que en el niño, pero se complica más.',
      epidemiologia: 'En urgencias de Estados Unidos, 1 de cada 5 casos fue de un adulto. Entre los casos complicados, 3 de cada 4 eran adultos.',
      clinica: 'Dolor de oído, sordera y fiebre tras un catarro. Si el tímpano se rompe, sale pus y el dolor baja. Jalar la oreja no duele.',
      criterios_dx: 'Basta una de estas: tímpano claramente abombado; tímpano poco abombado con dolor de menos de 48 horas o enrojecimiento intenso; o pus de inicio reciente que no viene del conducto. Un tímpano apenas rojo, sin líquido detrás, no basta.',
      complementarios: 'Revisar siempre: mastoides, movimiento de la cara, nuca, marcha y nistagmo.',
      tx_medico: 'Controlar el dolor y revisar en 2 o 3 días. En adultos hay pocos estudios propios: casi todo se toma de los niños.',
      tx_farmacologico: 'Paracetamol o ibuprofeno. Si se da antibiótico: amoxicilina 500 mg cada 8 h u 875 mg cada 12 h. Con clavulanato (875 mg cada 12 h) si hay una bacteria que produce betalactamasa o se sospecha. Son las dosis de la ficha técnica para adultos.',
      dx_diferencial: 'Oído normal con dolor: buscar en muelas, articulación de la mandíbula, garganta y cuello. En un fumador, cáncer de faringe o laringe.',
      criterios_uci: 'Hinchazón detrás de la oreja, cara paralizada, vértigo, sordera marcada, rigidez de nuca o confusión.',
      criterios_trasplante: 'Otorrinolaringología si hay complicación, si se repite o si queda líquido por más de 3 meses.',
      algoritmo: ['Otoscopia', '¿Tímpano abombado?', '¿Mastoides, cara, nuca?', 'Quitar el dolor', 'Antibiótico', 'Revisar en 2 o 3 días']
    },
    {
      nombre: 'Complicaciones de la otitis media', color: '#7a2e4a',
      definicion: 'La infección sale del oído medio hacia el hueso, el nervio facial, el oído interno o el cráneo.',
      epidemiologia: 'Ocurren en cerca de 0,26 % de las visitas a urgencias por otitis media. La mastoiditis es la más común. En una serie, 58 % de las meningitis bacterianas de adultos ingresados venían del oído.',
      factores_riesgo: ['Edad adulta', 'Otitis crónica', 'Colesteatoma', 'Diabetes'],
      criterios_dx: 'Mastoiditis: dolor, rubor e hinchazón detrás de la oreja, que la empuja hacia delante. Laberinto: vértigo o sordera que no se explica por el líquido. Nervio facial: cara paralizada. Cráneo: dolor de cabeza intenso, fiebre, vómito, rigidez de nuca, crisis o sueño.',
      imagen: 'Tomografía de peñasco con contraste. Resonancia con venografía si se sospecha absceso o trombosis del seno. Ver opaca la mastoides en una tomografía, sin clínica, no es mastoiditis.',
      laboratorio: 'Hemocultivos y cultivo del pus del oído. Punción lumbar si hay sospecha de meningitis. En esa serie, el oído dio síntomas solo en 70 % de las meningitis: mirar el tímpano en toda meningitis.',
      tx_medico: 'Hospitalizar y avisar a otorrinolaringología el mismo día. La meningitis se trata según su tema, sin esperar la imagen si esta la retrasa.',
      tx_farmacologico: 'Antibiótico intravenoso de amplio espectro. Si hay extensión al cráneo, una cefalosporina de tercera generación, como ceftriaxona. En el daño del oído interno, una serie usó amoxicilina con clavulanato de 7 a 14 días junto con corticoide sistémico.',
      tx_intervencionista: 'Drenaje por el tímpano, con o sin tubo. Mastoidectomía o drenaje del absceso si no mejora o si hay pus.',
      pronostico: 'Con daño del oído interno, el oído mejoró con los tres tratamientos comparados. De 58 a 72 % se recuperó por completo.',
      algoritmo: ['Detrás de la oreja', 'Cara y nistagmo', 'Nuca y conciencia', 'Antibiótico intravenoso', 'Tomografía', 'Otorrino hoy']
    },
    {
      nombre: 'Líquido en el oído sin infección', color: '#3d6a73',
      figura: 'oidos',
      definicion: 'Otitis media con derrame: hay líquido detrás del tímpano, sin dolor ni fiebre. La trompa de Eustaquio no ventila bien.',
      epidemiologia: 'En una clínica se halló en 3,2 % de los oídos de adultos. Se asocia a alergia, sinusitis y catarros. Un tercio lo tiene en los dos oídos.',
      clinica: 'Oído tapado, oye menos y a veces siente que algo se mueve. Tímpano opaco, con nivel o burbujas. Weber hacia el lado tapado.',
      criterios_dx: 'Otoscopia con líquido y sin inflamación aguda. La timpanometría plana (tipo B) lo confirma.',
      dx_diferencial: 'De un solo lado y persistente en un adulto: puede ser cáncer de nasofaringe que tapa la trompa. Fue 1,2 % en una serie de Nigeria y 5,7 % en una de Taiwán. Buscar ganglios en el cuello y sangrado nasal.',
      complementarios: 'Mirar la nasofaringe con endoscopio si es de un solo lado, si persiste o si hay ganglios, sangrado o visión doble.',
      tx_medico: 'Tratar la rinitis o la sinusitis de base. La mayoría de los que siguen a un catarro se resuelven solos en semanas.',
      criterios_tips: 'No dar antibiótico: no hay infección aguda.',
      tx_intervencionista: 'Tubo de ventilación si persiste y afecta la audición.',
      criterios_trasplante: 'Otorrinolaringología si dura más de 3 meses. Antes, si es de un solo lado sin catarro previo.',
      algoritmo: ['¿Sin dolor ni fiebre?', '¿Un lado o los dos?', 'Palpar el cuello', 'Nasofaringe si un lado', 'Tratar la nariz', 'Revisar en 6 a 12 semanas']
    },
    {
      nombre: 'Otitis media crónica y colesteatoma', color: '#6b5a2e',
      definicion: 'Oído que supura por semanas a través de un tímpano perforado. El colesteatoma es piel que crece dentro del oído medio y destruye el hueso.',
      criterios_dx: 'Secreción por una perforación. El tiempo mínimo varía según la definición: de 2 a más de 6 semanas. Perforación central: menos riesgo. Perforación en la parte alta o en el borde, con escamas o mal olor: colesteatoma hasta demostrar lo contrario.',
      laboratorio: 'Cultivo si no responde. Los más frecuentes son Pseudomonas aeruginosa y Staphylococcus aureus.',
      imagen: 'Tomografía de peñasco si se sospecha colesteatoma o complicación.',
      tx_medico: 'Limpiar y secar el oído antes de cada aplicación de gotas. Evitar que entre agua.',
      tx_farmacologico: 'Gotas de quinolona: ofloxacino al 0,3 %, 10 gotas cada 12 h por 14 días. Funcionan mejor que la quinolona oral, con certeza baja. El antibiótico oral solo no es la elección.',
      criterios_tips: 'No usar gotas con neomicina: pueden dañar la cóclea, y no se aplican con el tímpano roto.',
      tx_intervencionista: 'El colesteatoma se opera. La perforación seca se puede cerrar con timpanoplastia.',
      criterios_uci: 'Vértigo, cara paralizada, dolor de cabeza o fiebre en un oído que supura: complicación.',
      criterios_trasplante: 'Otorrinolaringología para todos. Pronto si hay sospecha de colesteatoma.',
      algoritmo: ['¿Perforado?', '¿Escamas, mal olor, borde?', 'Limpiar y secar', 'Gotas de quinolona 14 días', 'Audiometría', 'Referir']
    },
    {
      nombre: 'Otitis externa aguda', color: '#3d5a73',
      figura: 'oidos',
      definicion: 'Inflamación difusa de la piel del conducto, de menos de 6 semanas. La favorecen el agua, el calor, los hisopos y los audífonos.',
      epidemiologia: 'Cerca de 1 de cada 10 personas la tiene alguna vez en la vida.',
      clinica: 'Dolor, comezón, secreción y oído tapado. Duele al jalar la oreja o al presionar el trago. Conducto rojo e hinchado, con restos húmedos.',
      criterios_dx: 'Conducto inflamado y doloroso, con tímpano normal si se alcanza a ver. Las gotas bastan si no hay fiebre, si la infección no sale del conducto y si la persona tiene buenas defensas.',
      tx_medico: 'Limpiar el conducto con cuidado, analgésico y mantener el oído seco. Si está tan cerrado que no entran las gotas, se coloca una mecha.',
      tx_farmacologico: 'Gotas por 7 días: ciprofloxacino con dexametasona, 4 gotas cada 12 h; u ofloxacino al 0,3 %, 10 gotas una vez al día. El corticoide baja la hinchazón. Antibiótico oral solo si la infección sale del conducto, o si hay diabetes mal controlada o defensas bajas.',
      dx_diferencial: 'Mucha comezón y material blanco o negro: hongos. Vesículas y cara paralizada: zóster ótico. Escamas en otros sitios: eccema o psoriasis. Dolor desproporcionado: otitis externa necrosante.',
      criterios_tips: 'No usar gotas con neomicina si no se ve el tímpano íntegro. Además, causan alergia de contacto.',
      seguimiento_ambulatorio: 'Debe doler mucho menos en 2 o 3 días. Si a las 2 semanas no cura, buscar la forma necrosante, hongos o alergia a las gotas. No usar hisopos.',
      algoritmo: ['¿Duele al jalar la oreja?', '¿Diabetes o defensas bajas?', 'Limpiar', '¿Se ve el tímpano?', 'Gotas por 7 días', 'Volver si no mejora']
    },
    {
      nombre: 'Otitis externa necrosante', color: '#5a1f2e',
      figura: 'necrosante',
      definicion: 'Infección que pasa del conducto al hueso de la base del cráneo. Casi siempre por Pseudomonas aeruginosa. Antes se llamaba «maligna», pero no es cáncer.',
      factores_riesgo: ['Diabetes', '65 años o más', 'Defensas bajas', 'Desnutrición y fragilidad', 'Lavado de oído reciente en una persona con diabetes'],
      clinica: 'Dolor intenso que despierta en la noche y no concuerda con lo que se ve. Supuración. Tejido rojo y granuloso en el piso del conducto. Tardíos: cara paralizada, ronquera o dificultad para tragar.',
      criterios_dx: 'El consenso COSNOE pide el conjunto: dolor de oído, también nocturno; secreción, hinchazón y tejido de granulación; 2 semanas o más sin responder al tratamiento; un factor que baje las defensas; y tomografía o resonancia positiva. La biopsia debe ser negativa para cáncer.',
      laboratorio: 'Cultivo antes del antibiótico. Velocidad de sedimentación, proteína C reactiva, creatinina, glucosa y hemoglobina glucosilada. Si salen normales, no la descartan. No hace falta un cultivo positivo para diagnosticarla.',
      imagen: 'Tomografía de peñasco: erosión del hueso. En una serie, la tenía 59 %. Resonancia para partes blandas, nervios y cráneo.',
      complementarios: 'Biopsia del tejido de granulación: el carcinoma del conducto se ve igual. Nasofibroscopia para ver las cuerdas vocales.',
      tx_medico: 'Limpiezas frecuentes del conducto, control de la glucosa y analgesia. Vigilar el riñón.',
      tx_farmacologico: 'Sin nervios afectados, dolor controlable e imagen limitada: ciprofloxacino 750 mg por la boca cada 12 h, de 4 a 6 semanas como mínimo, ajustado al riñón. Grave o sin respuesta: ceftazidima intravenosa, al menos 6 semanas. Corregir con el cultivo.',
      criterios_uci: 'Hospitalizar si hay parálisis facial, ronquera, dificultad para tragar o abrir la boca, imagen extensa, o si no mejora en 2 a 3 semanas con tratamiento oral.',
      pronostico: 'En una serie de 34 personas, 97 % tenía diabetes, 35 % de las bacterias resistía al ciprofloxacino, 32 % recayó y 9 % murió.',
      criterios_trasplante: 'Otorrinolaringología e infectología desde la sospecha.',
      algoritmo: ['¿Dolor nocturno y diabetes?', 'Nervios craneales', 'Cultivo y biopsia', 'Tomografía', 'Antibiótico contra Pseudomonas', 'Seis semanas o más']
    },
    {
      nombre: 'Sordera súbita: una urgencia', color: '#4a3a7a',
      figura: 'diapason',
      definicion: 'Pérdida de audición neurosensorial de 30 dB o más, en 3 frecuencias seguidas, en 72 horas o menos.',
      epidemiologia: 'Casi siempre de un solo oído. La mayoría queda sin causa conocida. Cerca de un tercio se recupera sin tratamiento.',
      clinica: '«Desperté sin oír de un lado», zumbido, oído lleno, a veces vértigo. Se confunde con cerumen o con catarro, y así se pierden días.',
      criterios_dx: 'Otoscopia normal, Weber hacia el oído sano y audiometría que lo confirma. La audiometría se pide cuanto antes, sin pasar de 14 días.',
      imagen: 'Resonancia de conductos auditivos internos y encéfalo, para descartar un schwannoma. No pedir tomografía de rutina: solo si hay trauma, infección, signos neurológicos o no hay resonancia.',
      laboratorio: 'No de rutina. Dirigido si es de los dos oídos, se repite o hay síntomas generales: sífilis, autoinmunidad y otras causas.',
      tx_farmacologico: 'Prednisolona 1 mg/kg al día en una toma, tope habitual de 60 mg, de 10 a 14 días. Funciona mejor en las primeras 2 semanas. Opción inicial, o si la recuperación es parcial: corticoide a través del tímpano.',
      tx_medico: 'Si la audiometría tarda y el diapasón orienta a daño neurosensorial, comentar el inicio del corticoide con otorrinolaringología. Oxígeno hiperbárico: opción en casos profundos elegidos.',
      criterios_tips: 'No dar antivirales, vasodilatadores ni trombolíticos. No tratar como «catarro del oído» sin diapasón.',
      criterios_uci: 'Con vértigo, visión doble, cara débil o marcha inestable: puede ser un ictus de la arteria cerebelosa anteroinferior.',
      seguimiento_ambulatorio: 'Audiometría al terminar el tratamiento, y de nuevo entre los 2 y los 6 meses. Rehabilitación auditiva si queda sordera.',
      algoritmo: ['Otoscopia', 'Weber y Rinne', '¿Signos neurológicos?', 'Audiometría urgente', 'Corticoide', 'Resonancia']
    },
    {
      nombre: 'Tapón de cerumen', color: '#7a6a3d',
      definicion: 'Cerumen que da síntomas o que no deja ver el tímpano. Si no molesta ni estorba, no se quita.',
      epidemiologia: 'Lo tiene cerca de un tercio de los adultos mayores. Los hisopos, los tapones y los audífonos lo empujan hacia dentro.',
      criterios_dx: 'Se ve con el otoscopio. Oído tapado, oye menos, zumbido o comezón. Quitarlo y volver a probar la audición: si no mejora, no era eso.',
      tx_medico: 'Ablandarlo con agua o solución salina: ningún producto demostró ser mejor. Después, lavado suave con agua a temperatura corporal; fría o caliente provoca vértigo.',
      tx_intervencionista: 'Retiro bajo visión directa si no se puede lavar o si falla.',
      criterios_tips: 'No lavar si hay perforación, tubo de ventilación, cirugía del oído, otitis externa previa o si es el único oído que oye.',
      dx_diferencial: 'En personas con diabetes o defensas bajas, preferir el retiro manual. El lavado se ha asociado a otitis externa necrosante.',
      criterios_trasplante: 'Otorrinolaringología si hay perforación, cirugía previa, dolor o falla del retiro.',
      algoritmo: ['¿Da síntomas o estorba?', '¿Perforación, cirugía, diabetes?', 'Ablandar', 'Lavar con agua tibia', 'Volver a mirar', 'Repetir la prueba de audición']
    },
    {
      nombre: 'Vértigo: oído o cerebro', color: '#4a7a5c',
      definicion: 'Aquí va solo la orientación inicial. Las maniobras, el HINTS y el tratamiento están en el tema Vértigo.',
      clinica: 'Tres preguntas: ¿cuánto dura?, ¿qué lo provoca?, ¿oye menos? Segundos al girar en la cama: vértigo posicional. Horas con sordera y zumbido: enfermedad de Ménière. Días seguidos sin sordera: neuritis vestibular. Días seguidos con sordera: laberintitis o ictus.',
      criterios_dx: 'Primero se busca lo que no es del oído: arritmia, glucosa baja, anemia, fármacos. Después, signos neurológicos y marcha. Si todo eso es normal, la forma del nistagmo decide.',
      imagen: 'La tomografía simple detecta cerca de 10 % de los ictus de fosa posterior. Normal no descarta nada. La resonancia temprana también puede fallar en las primeras horas.',
      dx_diferencial: 'Vértigo con sordera súbita no es siempre del oído: la arteria cerebelosa anteroinferior riega el oído interno. Con factores de riesgo vascular, tratar como ictus hasta aclararlo.',
      tx_medico: 'Vértigo posicional: maniobra de Epley o de Semont, una o dos sesiones. Los sedantes vestibulares, solo los primeros días y si hay vómito.',
      criterios_uci: 'No puede caminar, visión doble, habla arrastrada, cara o brazo débil, dolor de cabeza o de nuca nuevo e intenso: vía de ictus.',
      algoritmo: ['Glucosa, presión, electrocardiograma', 'Signos neurológicos y marcha', '¿Cuánto dura?', '¿Qué lo provoca?', '¿Oye menos?', 'Ir al tema Vértigo']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La mayoría se sigue en consulta. Lo que más protege es dejar por escrito qué datos obligan a volver y en qué fecha se revisa.',
    parametros: [
      'Sinusitis: 7 días después del diagnóstico',
      'Otitis media aguda: dolor y fiebre a los 2 o 3 días',
      'Otitis externa: dolor a los 2 o 3 días; curación a las 2 semanas',
      'Complicación en el ojo: visión, pupilas y movimiento varias veces al día',
      'Otitis externa necrosante: dolor nocturno, nervios craneales, creatinina y marcadores de inflamación cada semana',
      'Sordera súbita: audiometría al terminar el corticoide y glucosa mientras lo toma',
      'Derrame de un solo lado: no perderlo de vista hasta ver la nasofaringe'
    ],
    criterios_uci_general: 'Baja de visión, visión doble, rigidez de nuca, confusión, crisis, cara paralizada o marcha imposible.',
    criterios_tips_general: 'No recetar un segundo o tercer antibiótico sin volver a explorar. No decir «es del oído» sin haber mirado el oído, la marcha y los nervios craneales.',
    criterios_trasplante_general: 'Mismo día: complicación en ojo o cráneo, mastoiditis, otitis externa necrosante, sordera súbita. En semanas: derrame de un lado, oído que supura, sinusitis crónica con pólipos.',
    prevencion: '<strong>Oído:</strong> nada de hisopos; secarlo después de nadar. <strong>Vacunas:</strong> neumococo e influenza según la edad y el riesgo. <strong>Tabaco:</strong> dejarlo. <strong>Antibiótico:</strong> solo con criterios.'
  }
};

export const compCites = {
  'Rinosinusitis aguda viral': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1], criterios_tips: [1] },
  'Rinosinusitis aguda bacteriana': { definicion: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1, 3], criterios_tips: [1], pronostico: [1, 2] },
  'Sinusitis que no mejora en 7 días': { definicion: [1], criterios_dx: [1], tx_farmacologico: [1], imagen: [1] },
  'Complicación en el ojo o en el cráneo': { definicion: [4], clinica: [1], criterios_dx: [4], imagen: [1, 4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], pronostico: [4] },
  'Rinosinusitis crónica y recurrente': { definicion: [1], criterios_dx: [1], imagen: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1] },
  'Otitis media aguda en el adulto': { epidemiologia: [5], criterios_dx: [22], tx_farmacologico: [3] },
  'Complicaciones de la otitis media': { epidemiologia: [5, 7], criterios_dx: [23], imagen: [5, 23], laboratorio: [7], tx_farmacologico: [6, 23], tx_intervencionista: [6, 23], pronostico: [6] },
  'Líquido en el oído sin infección': { definicion: [8], epidemiologia: [8], clinica: [8], criterios_dx: [8], dx_diferencial: [8] },
  'Otitis media crónica y colesteatoma': { definicion: [9], criterios_dx: [9], laboratorio: [9], tx_farmacologico: [21, 10, 11], criterios_tips: [21] },
  'Otitis externa aguda': { definicion: [12, 14], epidemiologia: [13], criterios_dx: [12, 14], tx_medico: [13], tx_farmacologico: [21, 13], criterios_tips: [21] },
  'Otitis externa necrosante': { definicion: [15, 16], factores_riesgo: [15, 16], clinica: [16], criterios_dx: [15], laboratorio: [15, 16], imagen: [16], complementarios: [16], tx_medico: [16], tx_farmacologico: [16], criterios_uci: [16], pronostico: [16] },
  'Sordera súbita: una urgencia': { definicion: [18], epidemiologia: [18], criterios_dx: [18], imagen: [18], laboratorio: [18], tx_farmacologico: [18], tx_medico: [18], criterios_tips: [18], criterios_uci: [18, 19], seguimiento_ambulatorio: [18] },
  'Tapón de cerumen': { definicion: [17], epidemiologia: [17], criterios_dx: [17], tx_medico: [17], tx_intervencionista: [17], criterios_tips: [17], dx_diferencial: [17] },
  'Vértigo: oído o cerebro': { criterios_dx: [19, 20], imagen: [19], dx_diferencial: [19], tx_medico: [19] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Ya estaba mejor y volví a empeorar»', p: 'Sinusitis bacteriana', desc: 'La recaída dentro de los 10 días es uno de los dos criterios.' },
  { s: '«Tengo sinusitis cada mes, pero no me sale moco»', p: 'Migraña', desc: 'Sin moco purulento no es sinusitis. Preguntar por náusea y molestia con la luz.' },
  { s: '«El oído no me deja dormir», en una persona con diabetes', p: 'Otitis externa necrosante', desc: 'Buscar tejido granuloso en el conducto y explorar los nervios craneales.' },
  { s: '«Desperté con el oído tapado»', p: 'Sordera súbita', desc: 'Otoscopia y diapasón ese mismo día. Weber al lado sano: urgencia.' },
  { s: '«Me duele cuando me jalan la oreja»', p: 'Otitis externa', desc: 'En la otitis media, jalar la oreja no duele.' },
  { s: '«Tengo un oído tapado desde hace dos meses»', p: 'Derrame de un lado', desc: 'En un adulto, mirar la nasofaringe y palpar el cuello.' }
];

export const escalaRefs = {
  'Sinusitis: ¿viral o bacteriana? (calculadora disponible)': [1],
  'Oído que duele o supura (calculadora disponible)': [9, 12, 15, 22],
  'Weber y Rinne (calculadora disponible)': [18],
  'Prednisolona en la sordera súbita (calculadora disponible)': [18],
  'Gotas para el oído (calculadora disponible)': [13, 16, 21]
};
export const escalaCalc = {
  'Sinusitis: ¿viral o bacteriana? (calculadora disponible)': 'orlSinusitis',
  'Oído que duele o supura (calculadora disponible)': 'orlOido',
  'Weber y Rinne (calculadora disponible)': 'orlDiapason',
  'Prednisolona en la sordera súbita (calculadora disponible)': 'orlSordera',
  'Gotas para el oído (calculadora disponible)': 'orlGotas'
};

export const compGroups = [
  { title: 'Nariz y senos', items: ['Rinosinusitis aguda viral', 'Rinosinusitis aguda bacteriana', 'Sinusitis que no mejora en 7 días', 'Complicación en el ojo o en el cráneo', 'Rinosinusitis crónica y recurrente'] },
  { title: 'Oído medio', items: ['Otitis media aguda en el adulto', 'Complicaciones de la otitis media', 'Líquido en el oído sin infección', 'Otitis media crónica y colesteatoma'] },
  { title: 'Conducto auditivo', items: ['Otitis externa aguda', 'Otitis externa necrosante', 'Tapón de cerumen'] },
  { title: 'Sordera y vértigo', items: ['Sordera súbita: una urgencia', 'Vértigo: oído o cerebro'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. La rinitis alérgica y el vértigo tienen su propio tema, con más detalle.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otros estudios',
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

export const diagnosticoIntro = 'Otoscopio, diapasón y una buena exploración de ojos, nuca, cara y marcha resuelven casi todo. La imagen se reserva para las complicaciones.';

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
  root: { title: '¿Cara, oído o vértigo?', color: '#7a5540', target: 'definicion' },
  branches: [
    { title: 'Cara y moco espeso', sub: 'Contar los días', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Menos de 10 días', sub: 'Viral: aliviar', color: '#3f6b52', target: 'complicaciones' },
      { title: '10 días o recaída', sub: 'Bacteriana', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Ojo, nuca, conciencia', sub: 'Urgencias', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Oído', sub: 'Conducto o tímpano', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Duele al jalar', sub: 'Otitis externa', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Tímpano abombado', sub: 'Otitis media', color: '#8c3a3a', target: 'complicaciones' },
      { title: 'Sordera en horas', sub: 'Diapasón hoy', color: '#4a3a7a', target: 'complicaciones' }
    ] },
    { title: 'Vértigo', sub: 'Marcha y nervios', color: '#4a7a5c', target: 'complicaciones', leaves: [
      { title: 'No puede caminar', sub: 'Pensar en ictus', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Segundos al girar', sub: 'Posicional', color: '#4a7a5c', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 5, 16, 18], laboratorio: [1, 15, 16], no_invasivos: [1, 18], imagen: [1, 5, 16, 18] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 16, 18];
export const figurasDefinicion = ['oidos'];
export const figurasClasificacion = ['evolucion'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const fila = (y, t, a, b, c) => `
  <line x1="6" y1="${y + 30}" x2="474" y2="${y + 30}" stroke="var(--line)"/>
  <text x="8" y="${y + 20}" font-size="13.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="104" y="${y + 20}" font-size="13" fill="var(--ink)">${a}</text>
  <text x="230" y="${y + 20}" font-size="13" fill="var(--ink)">${b}</text>
  <text x="358" y="${y + 20}" font-size="13" fill="var(--ink)">${c}</text>`;

export const figuras = {
  'evolucion': {
    titulo: 'La evolución distingue virus de bacteria',
    fuente: 'Guía de sinusitis del adulto, 2015 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="orl-e-t orl-e-d">
      <title id="orl-e-t">Tres formas de evolución de la rinosinusitis aguda</title>
      <desc id="orl-e-d">Viral: sube hasta el día 2 o 3 y baja poco a poco. Bacteriana persistente: sigue igual después del día 10. Bacteriana con recaída: mejora y vuelve a empeorar antes del día 10.</desc>
      <line x1="40" y1="190" x2="466" y2="190" stroke="var(--ink-dim)"/><line x1="40" y1="20" x2="40" y2="190" stroke="var(--ink-dim)"/>
      <line x1="320" y1="20" x2="320" y2="190" stroke="var(--ink-dim)" stroke-dasharray="4 4"/>
      <text x="320" y="208" font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Día 10</text>
      <text x="110" y="208" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Día 3</text>
      <text x="48" y="16" font-size="13.5" fill="var(--ink-dim)">Molestia</text>
      <path d="M40 185 C70 60 95 50 115 52 C180 60 270 160 460 184" fill="none" stroke="${VERDE}" stroke-width="3.5"/>
      <path d="M40 185 C70 80 95 74 130 76 L460 80" fill="none" stroke="${AMBAR}" stroke-width="3.5"/>
      <path d="M40 185 C70 90 95 86 115 92 C160 110 185 150 210 152 C240 150 260 50 300 36 L380 34" fill="none" stroke="${ROJO}" stroke-width="3.5" stroke-dasharray="9 5"/>
      <rect x="8" y="222" width="16" height="5" fill="${VERDE}"/><text x="30" y="229" font-size="13.5" fill="var(--ink)">Viral: baja poco a poco</text>
      <rect x="236" y="222" width="16" height="5" fill="${AMBAR}"/><text x="258" y="229" font-size="13.5" fill="var(--ink)">Bacteriana: no mejora</text>
      <line x1="8" y1="249" x2="24" y2="249" stroke="${ROJO}" stroke-width="4" stroke-dasharray="6 3"/><text x="30" y="254" font-size="13.5" fill="var(--ink)">Bacteriana: mejora y recae antes del día 10</text>
    </svg>`
  },
  'oidos': {
    titulo: 'Tres oídos que se confunden',
    fuente: 'Dibujo propio.',
    html: `<svg viewBox="0 0 480 240" role="img" aria-labelledby="orl-o-t orl-o-d">
      <title id="orl-o-t">Otitis externa, otitis media aguda y derrame</title>
      <desc id="orl-o-d">Otitis externa: dolor al jalar la oreja, conducto hinchado, tímpano normal, se trata con gotas. Otitis media aguda: dolor profundo tras un catarro, conducto normal, tímpano rojo y abombado, analgésico y antibiótico. Derrame: sin dolor, conducto normal, líquido o burbujas, se observa y en un adulto se mira la nasofaringe si es de un lado.</desc>
      <rect x="98" y="4" width="122" height="32" rx="6" fill="${AZUL}"/><text x="159" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">Externa</text>
      <rect x="226" y="4" width="122" height="32" rx="6" fill="${ROJO}"/><text x="287" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">Media aguda</text>
      <rect x="354" y="4" width="120" height="32" rx="6" fill="${VERDE}"/><text x="414" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">Derrame</text>
      ${fila(40, 'Dolor', 'Al jalar', 'Profundo', 'No')}
      ${fila(72, 'Fiebre', 'Rara', 'Frecuente', 'No')}
      ${fila(104, 'Antes hubo', 'Agua, hisopo', 'Catarro', 'Catarro, alergia')}
      ${fila(136, 'Conducto', 'Hinchado', 'Normal', 'Normal')}
      ${fila(168, 'Tímpano', 'Normal', 'Abombado', 'Con líquido')}
      ${fila(200, 'Se trata', 'Gotas', 'Analgésico', 'La nariz')}
    </svg>`
  },
  'orbita': {
    titulo: 'Sinusitis con ojo hinchado',
    fuente: 'Clasificación de Chandler y serie de 213 adultos, 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="orl-r-t orl-r-d">
      <title id="orl-r-t">Grados de afectación del ojo por sinusitis</title>
      <desc id="orl-r-d">Uno, preseptal: párpado hinchado, ojo normal. Dos, celulitis orbitaria: dolor al mover, ojo saltón. Tres, absceso junto al hueso. Cuatro, absceso en la órbita. Cinco, trombosis del seno cavernoso. Desde el dos, hospital y tomografía con contraste.</desc>
      ${caja(4, 46, 'I. Preseptal', 'Párpado hinchado. El ojo se mueve y ve bien', VERDE)}
      ${caja(56, 46, 'II. Celulitis orbitaria', 'Dolor al mover, ojo saltón, visión doble', AMBAR)}
      ${caja(108, 46, 'III. Absceso junto al hueso', 'El ojo se desplaza', ROJO)}
      ${caja(160, 46, 'IV. Absceso dentro de la órbita', 'Ojo fijo, baja de visión', ROJO)}
      ${caja(212, 46, 'V. Trombosis del seno cavernoso', 'Pasa al otro ojo. Varios nervios. Muy grave', ROJO)}
    </svg>`
  },
  'necrosante': {
    titulo: '¿Otitis externa común o necrosante?',
    fuente: 'Consenso COSNOE 2024 y protocolo de São Paulo 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="orl-n-t orl-n-d">
      <title id="orl-n-t">Datos que hacen pensar en otitis externa necrosante</title>
      <desc id="orl-n-d">Persona: diabetes, 65 años o más, defensas bajas. Dolor: nocturno y mayor de lo que se ve. Conducto: tejido granuloso y secreción. Tiempo: dos semanas o más sin responder. Tarde: cara paralizada, ronquera o dificultad para tragar.</desc>
      ${caja(4, 46, 'La persona', 'Diabetes, 65 años o más, defensas bajas', AZUL)}
      ${caja(56, 46, 'El dolor', 'Despierta en la noche. Mayor de lo que se ve', ROJO)}
      ${caja(108, 46, 'El conducto', 'Tejido rojo y granuloso, con secreción', AMBAR)}
      ${caja(160, 46, 'El tiempo', '2 semanas o más sin responder a las gotas', AMBAR)}
      ${caja(212, 46, 'Ya es tarde', 'Cara paralizada, ronquera, dificultad para tragar', ROJO)}
    </svg>`
  },
  'diapason': {
    titulo: 'Oído sordo: qué dice el diapasón',
    fuente: 'Dibujo propio.',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="orl-d-t orl-d-d">
      <title id="orl-d-t">Weber y Rinne en un oído que no oye</title>
      <desc id="orl-d-d">Si el Weber se oye más en el oído sordo y el hueso gana al aire, la sordera es de conducción: cerumen, líquido o perforación. Si el Weber se oye más en el oído sano y el aire gana al hueso, es neurosensorial: si es súbita, urgencia, audiometría y corticoide.</desc>
      <text x="8" y="18" font-size="14.5" font-weight="700" fill="var(--ink)">Weber: diapasón en la frente. ¿Dónde se oye más?</text>
      ${caja(28, 56, 'En el oído sordo', 'Falla la conducción', VERDE, 6, 230)}
      ${caja(28, 56, 'En el oído sano', 'Falla la cóclea o el nervio', ROJO, 244, 230)}
      <text x="8" y="108" font-size="14.5" font-weight="700" fill="var(--ink)">Rinne en el oído sordo</text>
      ${caja(118, 56, 'Oye más por el hueso', 'Confirma conducción', VERDE, 6, 230)}
      ${caja(118, 56, 'Oye más por el aire', 'Apoya neurosensorial', ROJO, 244, 230)}
      <text x="8" y="200" font-size="13.5" fill="var(--ink)">Cerumen, líquido, perforación</text>
      <text x="246" y="200" font-size="13.5" font-weight="700" fill="var(--ink)">Súbita: audiometría ya</text>
      <text x="246" y="220" font-size="13.5" fill="var(--ink-dim)">y corticoide pronto</text>
    </svg>`
  }
};
