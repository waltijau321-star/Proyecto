// topics/registry.js
// Catálogo de temas de estudio. Cada entrada carga de forma perezosa (import dinámico)
// sus tres archivos de contenido y los compone en un único objeto `topic` que consume el motor.
// Agregar un tema nuevo = crear su carpeta con content.js, calculators.js y study.js, y añadir una entrada aquí.
//
// `accent` y `preguntas` están DUPLICADOS aquí a propósito: son los dos únicos datos de un tema
// que la portada necesita, y leerlos del módulo obligaba a Inicio a cargar los 106 temas antes
// de pintar nada (208 peticiones y 7.3 MB, y cada tema nuevo lo encarecía un poco más). La
// fuente de verdad sigue siendo el módulo del tema: `meta.accent` y la longitud de
// `study.quiz`. Una prueba de tests.js compara las dos copias tema por tema y falla si se
// desvían, que es lo único que hace sostenible la duplicación: al añadir o quitar preguntas
// hay que actualizar `preguntas` aquí, y la prueba lo recuerda.

export const registry = [
  {
    id: 'cirrosis-hepatica', titulo: 'Cirrosis', accent: '#7c2d2d', preguntas: 60,
    load: () => Promise.all([
      import('./cirrosis-hepatica/content.js'),
      import('./cirrosis-hepatica/calculators.js'),
      import('./cirrosis-hepatica/study.js')
    ])
  },
  {
    id: 'erge-trastornos-esofagicos',
    titulo: 'ERGE y trastornos esofágicos',
    accent: '#a8562a',
    preguntas: 33,
    load: () => Promise.all([
      import('./erge-trastornos-esofagicos/content.js'),
      import('./erge-trastornos-esofagicos/calculators.js'),
      import('./erge-trastornos-esofagicos/study.js')
    ])
  },
  {
    id: 'acido-peptica-h-pylori',
    titulo: 'Enfermedad ácido-péptica y H. pylori',
    accent: '#7a4a2e',
    preguntas: 33,
    load: () => Promise.all([
      import('./acido-peptica-h-pylori/content.js'),
      import('./acido-peptica-h-pylori/calculators.js'),
      import('./acido-peptica-h-pylori/study.js')
    ])
  },
  {
    id: 'enfermedad-inflamatoria-intestinal-sii',
    titulo: 'Enfermedad inflamatoria intestinal e intestino irritable',
    accent: '#5a4a7a',
    preguntas: 34,
    load: () => Promise.all([
      import('./enfermedad-inflamatoria-intestinal-sii/content.js'),
      import('./enfermedad-inflamatoria-intestinal-sii/calculators.js'),
      import('./enfermedad-inflamatoria-intestinal-sii/study.js')
    ])
  },
  {
    id: 'diarrea-cronica-malabsorcion',
    titulo: 'Diarrea crónica y malabsorción',
    accent: '#4a6a3a',
    preguntas: 34,
    load: () => Promise.all([
      import('./diarrea-cronica-malabsorcion/content.js'),
      import('./diarrea-cronica-malabsorcion/calculators.js'),
      import('./diarrea-cronica-malabsorcion/study.js')
    ])
  },
  {
    id: 'constipacion',
    titulo: 'Constipación',
    accent: '#6b5233',
    preguntas: 34,
    load: () => Promise.all([
      import('./constipacion/content.js'),
      import('./constipacion/calculators.js'),
      import('./constipacion/study.js')
    ])
  },
  {
    id: 'disfagia',
    titulo: 'Disfagia',
    accent: '#4a5a7a',
    preguntas: 34,
    load: () => Promise.all([
      import('./disfagia/content.js'),
      import('./disfagia/calculators.js'),
      import('./disfagia/study.js')
    ])
  },
  {
    id: 'isquemia-intestinal',
    titulo: 'Enfermedad vascular del intestino',
    accent: '#7a3b3b',
    preguntas: 30,
    load: () => Promise.all([
      import('./isquemia-intestinal/content.js'),
      import('./isquemia-intestinal/calculators.js'),
      import('./isquemia-intestinal/study.js')
    ])
  },
  {
    id: 'colestasis-via-biliar',
    titulo: 'Colestasis y enfermedades de la vía biliar',
    accent: '#5f6b2a',
    preguntas: 34,
    load: () => Promise.all([
      import('./colestasis-via-biliar/content.js'),
      import('./colestasis-via-biliar/calculators.js'),
      import('./colestasis-via-biliar/study.js')
    ])
  },
  {
    id: 'enfermedades-deposito-hepaticas',
    titulo: 'Enfermedades por depósito: hierro, cobre y amiloide',
    accent: '#9a5b2c',
    preguntas: 32,
    load: () => Promise.all([
      import('./enfermedades-deposito-hepaticas/content.js'),
      import('./enfermedades-deposito-hepaticas/calculators.js'),
      import('./enfermedades-deposito-hepaticas/study.js')
    ])
  },
  {
    id: 'neoplasias-digestivas',
    titulo: 'Neoplasias del esófago, estómago y colon-recto',
    accent: '#7a4a2b',
    preguntas: 30,
    load: () => Promise.all([
      import('./neoplasias-digestivas/content.js'),
      import('./neoplasias-digestivas/calculators.js'),
      import('./neoplasias-digestivas/study.js')
    ])
  },
  {
    id: 'tumores-hepaticos',
    titulo: 'Tumores hepáticos y carcinoma hepatocelular',
    accent: '#6b3f2a',
    preguntas: 30,
    load: () => Promise.all([
      import('./tumores-hepaticos/content.js'),
      import('./tumores-hepaticos/calculators.js'),
      import('./tumores-hepaticos/study.js')
    ])
  },
  {
    id: 'neoplasias-pancreas-biliar',
    titulo: 'Neoplasias del páncreas y vía biliar',
    accent: '#5b5a2c',
    preguntas: 30,
    load: () => Promise.all([
      import('./neoplasias-pancreas-biliar/content.js'),
      import('./neoplasias-pancreas-biliar/calculators.js'),
      import('./neoplasias-pancreas-biliar/study.js')
    ])
  },
  {
    id: 'enfermedad-diverticular',
    titulo: 'Enfermedad diverticular del colon',
    accent: '#6b5a2e',
    preguntas: 36,
    load: () => Promise.all([
      import('./enfermedad-diverticular/content.js'),
      import('./enfermedad-diverticular/calculators.js'),
      import('./enfermedad-diverticular/study.js')
    ])
  },
  {
    id: 'toxicidad-quimio-radioterapia',
    titulo: 'Complicaciones de quimioterapia y radioterapia',
    accent: '#5a3d7a',
    preguntas: 36,
    load: () => Promise.all([
      import('./toxicidad-quimio-radioterapia/content.js'),
      import('./toxicidad-quimio-radioterapia/calculators.js'),
      import('./toxicidad-quimio-radioterapia/study.js')
    ])
  },
  {
    id: 'intoxicacion-paracetamol',
    titulo: 'Intoxicación por paracetamol',
    accent: '#8a4a2e',
    preguntas: 34,
    load: () => Promise.all([
      import('./intoxicacion-paracetamol/content.js'),
      import('./intoxicacion-paracetamol/calculators.js'),
      import('./intoxicacion-paracetamol/study.js')
    ])
  },
  {
    id: 'transiciones-documentacion',
    titulo: 'Transiciones de cuidado y nota médica',
    accent: '#4a5d3a',
    preguntas: 44,
    load: () => Promise.all([
      import('./transiciones-documentacion/content.js'),
      import('./transiciones-documentacion/calculators.js'),
      import('./transiciones-documentacion/study.js')
    ])
  },
  {
    id: 'reacciones-adversas-farmacovigilancia',
    titulo: 'Reacciones adversas y farmacovigilancia',
    accent: '#7a4a2e',
    preguntas: 34,
    load: () => Promise.all([
      import('./reacciones-adversas-farmacovigilancia/content.js'),
      import('./reacciones-adversas-farmacovigilancia/calculators.js'),
      import('./reacciones-adversas-farmacovigilancia/study.js')
    ])
  },
  {
    id: 'reconciliacion-medicamentosa',
    titulo: 'Reconciliación medicamentosa',
    accent: '#2f5d62',
    preguntas: 34,
    load: () => Promise.all([
      import('./reconciliacion-medicamentosa/content.js'),
      import('./reconciliacion-medicamentosa/calculators.js'),
      import('./reconciliacion-medicamentosa/study.js')
    ])
  },
  {
    id: 'interacciones-farmacologicas',
    titulo: 'Interacciones farmacológicas relevantes',
    accent: '#6b3d5a',
    preguntas: 34,
    load: () => Promise.all([
      import('./interacciones-farmacologicas/content.js'),
      import('./interacciones-farmacologicas/calculators.js'),
      import('./interacciones-farmacologicas/study.js')
    ])
  },
  {
    id: 'ajuste-dosis-renal-hepatica',
    titulo: 'Ajuste de dosis en falla renal y hepática',
    accent: '#3d5a73',
    preguntas: 34,
    load: () => Promise.all([
      import('./ajuste-dosis-renal-hepatica/content.js'),
      import('./ajuste-dosis-renal-hepatica/calculators.js'),
      import('./ajuste-dosis-renal-hepatica/study.js')
    ])
  },
  {
    id: 'antidotos',
    titulo: 'Antídotos y su uso',
    accent: '#2f6b5a',
    preguntas: 35,
    load: () => Promise.all([
      import('./antidotos/content.js'),
      import('./antidotos/calculators.js'),
      import('./antidotos/study.js')
    ])
  },
  {
    id: 'sindrome-serotoninergico-neuroleptico',
    titulo: 'Síndrome serotoninérgico y neuroléptico maligno',
    accent: '#7a3d5a',
    preguntas: 36,
    load: () => Promise.all([
      import('./sindrome-serotoninergico-neuroleptico/content.js'),
      import('./sindrome-serotoninergico-neuroleptico/calculators.js'),
      import('./sindrome-serotoninergico-neuroleptico/study.js')
    ])
  },
  {
    id: 'tanatologia-duelo',
    titulo: 'Tanatología y duelo',
    accent: '#5a4a7d',
    preguntas: 33,
    load: () => Promise.all([
      import('./tanatologia-duelo/content.js'),
      import('./tanatologia-duelo/calculators.js'),
      import('./tanatologia-duelo/study.js')
    ])
  },
  {
    id: 'relacion-medico-paciente',
    titulo: 'Relación médico-paciente',
    accent: '#2f6b6b',
    preguntas: 33,
    load: () => Promise.all([
      import('./relacion-medico-paciente/content.js'),
      import('./relacion-medico-paciente/calculators.js'),
      import('./relacion-medico-paciente/study.js')
    ])
  },
  {
    id: 'malas-noticias',
    titulo: 'Comunicación de malas noticias',
    accent: '#5a4a7d',
    preguntas: 33,
    load: () => Promise.all([
      import('./malas-noticias/content.js'),
      import('./malas-noticias/calculators.js'),
      import('./malas-noticias/study.js')
    ])
  },
  {
    id: 'futilidad-limitacion-esfuerzo',
    titulo: 'Futilidad terapéutica y limitación del esfuerzo terapéutico',
    accent: '#6b4a3d',
    preguntas: 33,
    load: () => Promise.all([
      import('./futilidad-limitacion-esfuerzo/content.js'),
      import('./futilidad-limitacion-esfuerzo/calculators.js'),
      import('./futilidad-limitacion-esfuerzo/study.js')
    ])
  },
  {
    id: 'planificacion-anticipada',
    titulo: 'Planificación anticipada de cuidados',
    accent: '#5a6b3d',
    preguntas: 33,
    load: () => Promise.all([
      import('./planificacion-anticipada/content.js'),
      import('./planificacion-anticipada/calculators.js'),
      import('./planificacion-anticipada/study.js')
    ])
  },
  {
    id: 'consentimiento-confidencialidad',
    titulo: 'Consentimiento informado y confidencialidad',
    accent: '#3d6470',
    preguntas: 33,
    load: () => Promise.all([
      import('./consentimiento-confidencialidad/content.js'),
      import('./consentimiento-confidencialidad/calculators.js'),
      import('./consentimiento-confidencialidad/study.js')
    ])
  },
  {
    id: 'principios-bioetica',
    titulo: 'Principios de bioética clínica',
    accent: '#3f5a7a',
    preguntas: 33,
    load: () => Promise.all([
      import('./principios-bioetica/content.js'),
      import('./principios-bioetica/calculators.js'),
      import('./principios-bioetica/study.js')
    ])
  },
  {
    id: 'sedacion-paliativa',
    titulo: 'Sedación paliativa',
    accent: '#4a4a7a',
    preguntas: 35,
    load: () => Promise.all([
      import('./sedacion-paliativa/content.js'),
      import('./sedacion-paliativa/calculators.js'),
      import('./sedacion-paliativa/study.js')
    ])
  },
  {
    id: 'sintomas-final-vida',
    titulo: 'Manejo del dolor y síntomas al final de la vida',
    accent: '#5a5480',
    preguntas: 36,
    load: () => Promise.all([
      import('./sintomas-final-vida/content.js'),
      import('./sintomas-final-vida/calculators.js'),
      import('./sintomas-final-vida/study.js')
    ])
  },
  {
    id: 'soporte-sintomas-cancer',
    titulo: 'Cuidados de soporte y control de síntomas en cáncer',
    accent: '#3d6b6b',
    preguntas: 36,
    load: () => Promise.all([
      import('./soporte-sintomas-cancer/content.js'),
      import('./soporte-sintomas-cancer/calculators.js'),
      import('./soporte-sintomas-cancer/study.js')
    ])
  },
  {
    id: 'paraneoplasicos-primario-desconocido',
    titulo: 'Síndromes paraneoplásicos y metástasis de primario desconocido',
    accent: '#6b4a5a',
    preguntas: 36,
    load: () => Promise.all([
      import('./paraneoplasicos-primario-desconocido/content.js'),
      import('./paraneoplasicos-primario-desconocido/calculators.js'),
      import('./paraneoplasicos-primario-desconocido/study.js')
    ])
  },
  {
    id: 'urgencias-oncologicas',
    titulo: 'Urgencias oncológicas',
    accent: '#7a2e3d',
    preguntas: 36,
    load: () => Promise.all([
      import('./urgencias-oncologicas/content.js'),
      import('./urgencias-oncologicas/calculators.js'),
      import('./urgencias-oncologicas/study.js')
    ])
  },
  {
    id: 'desnutricion-estado-nutricional',
    titulo: 'Desnutrición y evaluación del estado nutricional',
    accent: '#6b642e',
    preguntas: 36,
    load: () => Promise.all([
      import('./desnutricion-estado-nutricional/content.js'),
      import('./desnutricion-estado-nutricional/calculators.js'),
      import('./desnutricion-estado-nutricional/study.js')
    ])
  },
  {
    id: 'tamizaje-oncologico',
    titulo: 'Tamizaje oncológico',
    accent: '#3d5f7a',
    preguntas: 36,
    load: () => Promise.all([
      import('./tamizaje-oncologico/content.js'),
      import('./tamizaje-oncologico/calculators.js'),
      import('./tamizaje-oncologico/study.js')
    ])
  },
  {
    id: 'hepatotoxicidad-farmacos',
    titulo: 'Daño hepático por fármacos (DILI)',
    accent: '#8a4a2e',
    preguntas: 36,
    load: () => Promise.all([
      import('./hepatotoxicidad-farmacos/content.js'),
      import('./hepatotoxicidad-farmacos/calculators.js'),
      import('./hepatotoxicidad-farmacos/study.js')
    ])
  },
  {
    id: 'hepatopatia-alcohol-masld',
    titulo: 'Hepatopatía por alcohol y MASLD',
    accent: '#7a5c2e',
    preguntas: 36,
    load: () => Promise.all([
      import('./hepatopatia-alcohol-masld/content.js'),
      import('./hepatopatia-alcohol-masld/calculators.js'),
      import('./hepatopatia-alcohol-masld/study.js')
    ])
  },
  {
    id: 'hepatitis-virales',
    titulo: 'Hepatitis virales',
    accent: '#8a6420',
    preguntas: 40,
    load: () => Promise.all([
      import('./hepatitis-virales/content.js'),
      import('./hepatitis-virales/calculators.js'),
      import('./hepatitis-virales/study.js')
    ])
  },
  {
    id: 'hemorragia-digestiva',
    titulo: 'Hemorragia digestiva alta y baja',
    accent: '#9a3b2f',
    preguntas: 40,
    load: () => Promise.all([
      import('./hemorragia-digestiva/content.js'),
      import('./hemorragia-digestiva/calculators.js'),
      import('./hemorragia-digestiva/study.js')
    ])
  },
  {
    id: 'sepsis', titulo: 'Sepsis / Choque séptico', accent: '#8c3a34', preguntas: 37,
    load: () => Promise.all([
      import('./sepsis/content.js'),
      import('./sepsis/calculators.js'),
      import('./sepsis/study.js')
    ])
  },
  {
    id: 'vasopresores-sedantes', titulo: 'Vasopresores y Sedantes', accent: '#3d5a73', preguntas: 42,
    load: () => Promise.all([
      import('./vasopresores-sedantes/content.js'),
      import('./vasopresores-sedantes/calculators.js'),
      import('./vasopresores-sedantes/study.js')
    ])
  },
  {
    id: 'historia-clinica', titulo: 'Historia Clínica y Anamnesis Dirigida', accent: '#3d5a73', preguntas: 24,
    load: () => Promise.all([
      import('./historia-clinica/content.js'),
      import('./historia-clinica/calculators.js'),
      import('./historia-clinica/study.js')
    ])
  },
  {
    id: 'exploracion-cardiovascular', titulo: 'Exploración Cardiovascular', accent: '#9c2b3e', preguntas: 35,
    load: () => Promise.all([
      import('./exploracion-cardiovascular/content.js'),
      import('./exploracion-cardiovascular/calculators.js'),
      import('./exploracion-cardiovascular/study.js')
    ])
  },
  {
    id: 'exploracion-respiratoria', titulo: 'Exploración Respiratoria', accent: '#2f6b5e', preguntas: 33,
    load: () => Promise.all([
      import('./exploracion-respiratoria/content.js'),
      import('./exploracion-respiratoria/calculators.js'),
      import('./exploracion-respiratoria/study.js')
    ])
  },
  {
    id: 'exploracion-abdominal', titulo: 'Exploración Abdominal', accent: '#7a4a23', preguntas: 38,
    load: () => Promise.all([
      import('./exploracion-abdominal/content.js'),
      import('./exploracion-abdominal/calculators.js'),
      import('./exploracion-abdominal/study.js')
    ])
  },
  {
    id: 'exploracion-neurologica', titulo: 'Exploración Neurológica', accent: '#4a3d73', preguntas: 45,
    load: () => Promise.all([
      import('./exploracion-neurologica/content.js'),
      import('./exploracion-neurologica/calculators.js'),
      import('./exploracion-neurologica/study.js')
    ])
  },
  {
    id: 'exploracion-piel-faneras', titulo: 'Exploración de Piel y Faneras', accent: '#8a6a1f', preguntas: 36,
    load: () => Promise.all([
      import('./exploracion-piel-faneras/content.js'),
      import('./exploracion-piel-faneras/calculators.js'),
      import('./exploracion-piel-faneras/study.js')
    ])
  },
  {
    id: 'exploracion-osteoarticular', titulo: 'Exploración Osteoarticular y de Extremidades', accent: '#2e5f6b', preguntas: 36,
    load: () => Promise.all([
      import('./exploracion-osteoarticular/content.js'),
      import('./exploracion-osteoarticular/calculators.js'),
      import('./exploracion-osteoarticular/study.js')
    ])
  },
  {
    id: 'exploracion-cabeza-cuello', titulo: 'Exploración de Cabeza, Cuello y Ganglios', accent: '#6b4a2e', preguntas: 32,
    load: () => Promise.all([
      import('./exploracion-cabeza-cuello/content.js'),
      import('./exploracion-cabeza-cuello/calculators.js'),
      import('./exploracion-cabeza-cuello/study.js')
    ])
  },
  {
    id: 'signos-clasicos', titulo: 'Signos y Maniobras Clásicas', accent: '#5c3d5c', preguntas: 33,
    load: () => Promise.all([
      import('./signos-clasicos/content.js'),
      import('./signos-clasicos/calculators.js'),
      import('./signos-clasicos/study.js')
    ])
  },
  {
    id: 'enfermedad-cerebrovascular', titulo: 'Enfermedad Cerebrovascular', accent: '#4a2d5e', preguntas: 40,
    load: () => Promise.all([
      import('./enfermedad-cerebrovascular/content.js'),
      import('./enfermedad-cerebrovascular/calculators.js'),
      import('./enfermedad-cerebrovascular/study.js')
    ])
  },
  {
    id: 'estado-epileptico', titulo: 'Estado Epiléptico y Epilepsia', accent: '#5c2d4a', preguntas: 40,
    load: () => Promise.all([
      import('./estado-epileptico/content.js'),
      import('./estado-epileptico/calculators.js'),
      import('./estado-epileptico/study.js')
    ])
  },
  {
    id: 'cefaleas', titulo: 'Cefaleas', accent: '#7a4a2e', preguntas: 40,
    load: () => Promise.all([
      import('./cefaleas/content.js'),
      import('./cefaleas/calculators.js'),
      import('./cefaleas/study.js')
    ])
  },
  {
    id: 'miocardiopatias', titulo: 'Miocardiopatías', accent: '#7a1f3d', preguntas: 37,
    load: () => Promise.all([
      import('./miocardiopatias/content.js'),
      import('./miocardiopatias/calculators.js'),
      import('./miocardiopatias/study.js')
    ])
  },
  {
    id: 'sindromes-mielodisplasicos', titulo: 'Síndromes Mielodisplásicos', accent: '#2d5c47', preguntas: 35,
    load: () => Promise.all([
      import('./sindromes-mielodisplasicos/content.js'),
      import('./sindromes-mielodisplasicos/calculators.js'),
      import('./sindromes-mielodisplasicos/study.js')
    ])
  },
  {
    id: 'sindromes-mieloproliferativos', titulo: 'Síndromes Mieloproliferativos', accent: '#4a6b8c', preguntas: 35,
    load: () => Promise.all([
      import('./sindromes-mieloproliferativos/content.js'),
      import('./sindromes-mieloproliferativos/calculators.js'),
      import('./sindromes-mieloproliferativos/study.js')
    ])
  },
  {
    id: 'anemia-aplasica', titulo: 'Anemia Aplásica', accent: '#8c4a3d', preguntas: 35,
    load: () => Promise.all([
      import('./anemia-aplasica/content.js'),
      import('./anemia-aplasica/calculators.js'),
      import('./anemia-aplasica/study.js')
    ])
  },
  {
    id: 'anemias-hemoliticas-hereditarias', titulo: 'Anemias Hemolíticas Hereditarias', accent: '#5c4a7a', preguntas: 35,
    load: () => Promise.all([
      import('./anemias-hemoliticas-hereditarias/content.js'),
      import('./anemias-hemoliticas-hereditarias/calculators.js'),
      import('./anemias-hemoliticas-hereditarias/study.js')
    ])
  },
  {
    id: 'anemias-hemoliticas-adquiridas', titulo: 'Anemias Hemolíticas Adquiridas', accent: '#6b2d4a', preguntas: 35,
    load: () => Promise.all([
      import('./anemias-hemoliticas-adquiridas/content.js'),
      import('./anemias-hemoliticas-adquiridas/calculators.js'),
      import('./anemias-hemoliticas-adquiridas/study.js')
    ])
  },
  {
    id: 'anemia-ferropenica', titulo: 'Anemia Ferropénica', accent: '#8c6b2d', preguntas: 35,
    load: () => Promise.all([
      import('./anemia-ferropenica/content.js'),
      import('./anemia-ferropenica/calculators.js'),
      import('./anemia-ferropenica/study.js')
    ])
  },
  {
    id: 'anemia-megaloblastica', titulo: 'Anemia Megaloblástica', accent: '#5c3d8c', preguntas: 35,
    load: () => Promise.all([
      import('./anemia-megaloblastica/content.js'),
      import('./anemia-megaloblastica/calculators.js'),
      import('./anemia-megaloblastica/study.js')
    ])
  },
  {
    id: 'anemia-enfermedad-cronica', titulo: 'Anemia de la Enfermedad Crónica', accent: '#4a5c73', preguntas: 35,
    load: () => Promise.all([
      import('./anemia-enfermedad-cronica/content.js'),
      import('./anemia-enfermedad-cronica/calculators.js'),
      import('./anemia-enfermedad-cronica/study.js')
    ])
  },
  {
    id: 'policitemia-secundaria', titulo: 'Policitemia Secundaria', accent: '#2e6b6b', preguntas: 35,
    load: () => Promise.all([
      import('./policitemia-secundaria/content.js'),
      import('./policitemia-secundaria/calculators.js'),
      import('./policitemia-secundaria/study.js')
    ])
  },
  {
    id: 'alteraciones-serie-blanca', titulo: 'Alteraciones de la Serie Blanca', accent: '#3d6b8c', preguntas: 35,
    load: () => Promise.all([
      import('./alteraciones-serie-blanca/content.js'),
      import('./alteraciones-serie-blanca/calculators.js'),
      import('./alteraciones-serie-blanca/study.js')
    ])
  },
  {
    id: 'porfirias', titulo: 'Porfirias', accent: '#6b3d5c', preguntas: 35,
    load: () => Promise.all([
      import('./porfirias/content.js'),
      import('./porfirias/calculators.js'),
      import('./porfirias/study.js')
    ])
  },
  {
    id: 'hemoglobinopatias', titulo: 'Hemoglobinopatías', accent: '#7a1f3d', preguntas: 35,
    load: () => Promise.all([
      import('./hemoglobinopatias/content.js'),
      import('./hemoglobinopatias/calculators.js'),
      import('./hemoglobinopatias/study.js')
    ])
  },
  {
    id: 'leucemia-aguda', titulo: 'Leucemia Aguda', accent: '#8c3a34', preguntas: 35,
    load: () => Promise.all([
      import('./leucemia-aguda/content.js'),
      import('./leucemia-aguda/calculators.js'),
      import('./leucemia-aguda/study.js')
    ])
  },
  {
    id: 'leucemia-linfocitica-cronica', titulo: 'Leucemia Linfocítica Crónica', accent: '#5c3d8c', preguntas: 35,
    load: () => Promise.all([
      import('./leucemia-linfocitica-cronica/content.js'),
      import('./leucemia-linfocitica-cronica/calculators.js'),
      import('./leucemia-linfocitica-cronica/study.js')
    ])
  },
  {
    id: 'linfomas', titulo: 'Linfomas', accent: '#6b3d5c', preguntas: 35,
    load: () => Promise.all([
      import('./linfomas/content.js'),
      import('./linfomas/calculators.js'),
      import('./linfomas/study.js')
    ])
  },
  {
    id: 'mieloma-multiple', titulo: 'Mieloma Múltiple', accent: '#7a1f3d', preguntas: 35,
    load: () => Promise.all([
      import('./mieloma-multiple/content.js'),
      import('./mieloma-multiple/calculators.js'),
      import('./mieloma-multiple/study.js')
    ])
  },
  {
    id: 'linfadenopatias', titulo: 'Linfadenopatías', accent: '#2d6b5c', preguntas: 35,
    load: () => Promise.all([
      import('./linfadenopatias/content.js'),
      import('./linfadenopatias/calculators.js'),
      import('./linfadenopatias/study.js')
    ])
  },
  {
    id: 'hiperesplenismo', titulo: 'Hiperesplenismo', accent: '#5c6b2d', preguntas: 35,
    load: () => Promise.all([
      import('./hiperesplenismo/content.js'),
      import('./hiperesplenismo/calculators.js'),
      import('./hiperesplenismo/study.js')
    ])
  },
  {
    id: 'sindrome-hiperviscosidad', titulo: 'Síndrome de Hiperviscosidad', accent: '#6b3d5c', preguntas: 35,
    load: () => Promise.all([
      import('./sindrome-hiperviscosidad/content.js'),
      import('./sindrome-hiperviscosidad/calculators.js'),
      import('./sindrome-hiperviscosidad/study.js')
    ])
  },
  {
    id: 'coagulacion-trombofilias', titulo: 'Trastornos de la Coagulación y Trombofilias', accent: '#5c3d73', preguntas: 35,
    load: () => Promise.all([
      import('./coagulacion-trombofilias/content.js'),
      import('./coagulacion-trombofilias/calculators.js'),
      import('./coagulacion-trombofilias/study.js')
    ])
  },
  {
    id: 'alteraciones-plaquetarias-cuantitativas', titulo: 'Alteraciones Plaquetarias Cuantitativas', accent: '#8a6a1f', preguntas: 35,
    load: () => Promise.all([
      import('./alteraciones-plaquetarias-cuantitativas/content.js'),
      import('./alteraciones-plaquetarias-cuantitativas/calculators.js'),
      import('./alteraciones-plaquetarias-cuantitativas/study.js')
    ])
  },
  {
    id: 'transfusion-hemoderivados', titulo: 'Transfusión de Hemoderivados', accent: '#1f5c73', preguntas: 35,
    load: () => Promise.all([
      import('./transfusion-hemoderivados/content.js'),
      import('./transfusion-hemoderivados/calculators.js'),
      import('./transfusion-hemoderivados/study.js')
    ])
  },
  {
    id: 'coagulacion-intravascular-diseminada', titulo: 'Coagulación Intravascular Diseminada', accent: '#8c1f3d', preguntas: 35,
    load: () => Promise.all([
      import('./coagulacion-intravascular-diseminada/content.js'),
      import('./coagulacion-intravascular-diseminada/calculators.js'),
      import('./coagulacion-intravascular-diseminada/study.js')
    ])
  },
  {
    id: 'traumatismo-craneoencefalico', titulo: 'Traumatismo Craneoencefálico', accent: '#4a3d73', preguntas: 35,
    load: () => Promise.all([
      import('./traumatismo-craneoencefalico/content.js'),
      import('./traumatismo-craneoencefalico/calculators.js'),
      import('./traumatismo-craneoencefalico/study.js')
    ])
  },
  {
    id: 'neoplasias-snc-hipertension-intracraneal', titulo: 'Neoplasias del SNC e Hipertensión Intracraneal', accent: '#5c4a2e', preguntas: 35,
    load: () => Promise.all([
      import('./neoplasias-snc-hipertension-intracraneal/content.js'),
      import('./neoplasias-snc-hipertension-intracraneal/calculators.js'),
      import('./neoplasias-snc-hipertension-intracraneal/study.js')
    ])
  },
  {
    id: 'sindrome-aortico-agudo', titulo: 'Síndrome Aórtico Agudo', accent: '#7a1f3d', preguntas: 35,
    load: () => Promise.all([
      import('./sindrome-aortico-agudo/content.js'),
      import('./sindrome-aortico-agudo/calculators.js'),
      import('./sindrome-aortico-agudo/study.js')
    ])
  },
  {
    id: 'trastornos-del-movimiento', titulo: 'Trastornos del Movimiento', accent: '#3f6b52', preguntas: 35,
    load: () => Promise.all([
      import('./trastornos-del-movimiento/content.js'),
      import('./trastornos-del-movimiento/calculators.js'),
      import('./trastornos-del-movimiento/study.js')
    ])
  },
  {
    id: 'esclerosis-multiple', titulo: 'Esclerosis Múltiple', accent: '#2e5c7a', preguntas: 35,
    load: () => Promise.all([
      import('./esclerosis-multiple/content.js'),
      import('./esclerosis-multiple/calculators.js'),
      import('./esclerosis-multiple/study.js')
    ])
  },
  {
    id: 'delirium-coma-encefalopatias', titulo: 'Delirium, Coma y Encefalopatías Metabólicas', accent: '#5c3a4a', preguntas: 35,
    load: () => Promise.all([
      import('./delirium-coma-encefalopatias/content.js'),
      import('./delirium-coma-encefalopatias/calculators.js'),
      import('./delirium-coma-encefalopatias/study.js')
    ])
  },
  {
    id: 'embolia-grasa', titulo: 'Embolia Grasa', accent: '#6b4a2e', preguntas: 35,
    load: () => Promise.all([
      import('./embolia-grasa/content.js'),
      import('./embolia-grasa/calculators.js'),
      import('./embolia-grasa/study.js')
    ])
  },
  {
    id: 'valoracion-preoperatoria', titulo: 'Valoración Preoperatoria', accent: '#3d5a73', preguntas: 35,
    load: () => Promise.all([
      import('./valoracion-preoperatoria/content.js'),
      import('./valoracion-preoperatoria/calculators.js'),
      import('./valoracion-preoperatoria/study.js')
    ])
  },
  {
    id: 'enfermedad-arterial-periferica', titulo: 'Enfermedad Arterial Periférica', accent: '#6e3b2e', preguntas: 36,
    load: () => Promise.all([
      import('./enfermedad-arterial-periferica/content.js'),
      import('./enfermedad-arterial-periferica/calculators.js'),
      import('./enfermedad-arterial-periferica/study.js')
    ])
  },
  {
    id: 'hipertension-arterial', titulo: 'Hipertensión Arterial', accent: '#8a2f43', preguntas: 36,
    load: () => Promise.all([
      import('./hipertension-arterial/content.js'),
      import('./hipertension-arterial/calculators.js'),
      import('./hipertension-arterial/study.js')
    ])
  },
  {
    id: 'dislipidemias', titulo: 'Dislipidemias', accent: '#9a6a2e', preguntas: 36,
    load: () => Promise.all([
      import('./dislipidemias/content.js'),
      import('./dislipidemias/calculators.js'),
      import('./dislipidemias/study.js')
    ])
  },
  {
    id: 'ventilacion-mecanica', titulo: 'Ventilación Mecánica', accent: '#2e6b7a', preguntas: 36,
    load: () => Promise.all([
      import('./ventilacion-mecanica/content.js'),
      import('./ventilacion-mecanica/calculators.js'),
      import('./ventilacion-mecanica/study.js')
    ])
  },
  {
    id: 'diabetes-mellitus', titulo: 'Diabetes Mellitus', accent: '#1f6f6b', preguntas: 36,
    load: () => Promise.all([
      import('./diabetes-mellitus/content.js'),
      import('./diabetes-mellitus/calculators.js'),
      import('./diabetes-mellitus/study.js')
    ])
  },
  {
    id: 'cetoacidosis-estado-hiperosmolar', titulo: 'Cetoacidosis Diabética y Estado Hiperosmolar', accent: '#9c3d2e', preguntas: 36,
    load: () => Promise.all([
      import('./cetoacidosis-estado-hiperosmolar/content.js'),
      import('./cetoacidosis-estado-hiperosmolar/calculators.js'),
      import('./cetoacidosis-estado-hiperosmolar/study.js')
    ])
  },
  {
    id: 'obesidad', titulo: 'Obesidad', accent: '#5f7a4a', preguntas: 36,
    load: () => Promise.all([
      import('./obesidad/content.js'),
      import('./obesidad/calculators.js'),
      import('./obesidad/study.js')
    ])
  },
  {
    id: 'sindrome-cardiovascular-renal-metabolico', titulo: 'Síndrome Cardiovascular-Renal-Metabólico', accent: '#3d6b8a', preguntas: 36,
    load: () => Promise.all([
      import('./sindrome-cardiovascular-renal-metabolico/content.js'),
      import('./sindrome-cardiovascular-renal-metabolico/calculators.js'),
      import('./sindrome-cardiovascular-renal-metabolico/study.js')
    ])
  },
  {
    id: 'osteoporosis', titulo: 'Osteoporosis', accent: '#7a6a55', preguntas: 36,
    load: () => Promise.all([
      import('./osteoporosis/content.js'),
      import('./osteoporosis/calculators.js'),
      import('./osteoporosis/study.js')
    ])
  },
  {
    id: 'hipotiroidismo', titulo: 'Hipotiroidismo', accent: '#4a6fa5', preguntas: 36,
    load: () => Promise.all([
      import('./hipotiroidismo/content.js'),
      import('./hipotiroidismo/calculators.js'),
      import('./hipotiroidismo/study.js')
    ])
  },
  {
    id: 'hipertiroidismo-tiroiditis', titulo: 'Hipertiroidismo y Tiroiditis', accent: '#b4552f', preguntas: 36,
    load: () => Promise.all([
      import('./hipertiroidismo-tiroiditis/content.js'),
      import('./hipertiroidismo-tiroiditis/calculators.js'),
      import('./hipertiroidismo-tiroiditis/study.js')
    ])
  },
  {
    id: 'urgencias-tiroideas', titulo: 'Urgencias Tiroideas', accent: '#8c2f39', preguntas: 36,
    load: () => Promise.all([
      import('./urgencias-tiroideas/content.js'),
      import('./urgencias-tiroideas/calculators.js'),
      import('./urgencias-tiroideas/study.js')
    ])
  },
  {
    id: 'nodulo-cancer-tiroides', titulo: 'Nódulo y Cáncer de Tiroides', accent: '#5b4a86', preguntas: 36,
    load: () => Promise.all([
      import('./nodulo-cancer-tiroides/content.js'),
      import('./nodulo-cancer-tiroides/calculators.js'),
      import('./nodulo-cancer-tiroides/study.js')
    ])
  },
  {
    id: 'metabolismo-oseo-mineral', titulo: 'Metabolismo Óseo y Mineral', accent: '#2f7a6b', preguntas: 36,
    load: () => Promise.all([
      import('./metabolismo-oseo-mineral/content.js'),
      import('./metabolismo-oseo-mineral/calculators.js'),
      import('./metabolismo-oseo-mineral/study.js')
    ])
  },
  {
    id: 'epoc', titulo: 'EPOC', accent: '#2f5d6e', preguntas: 36,
    load: () => Promise.all([
      import('./epoc/content.js'),
      import('./epoc/calculators.js'),
      import('./epoc/study.js')
    ])
  },
  {
    id: 'asma', titulo: 'Asma', accent: '#3f7a4a', preguntas: 36,
    load: () => Promise.all([
      import('./asma/content.js'),
      import('./asma/calculators.js'),
      import('./asma/study.js')
    ])
  },
  {
    id: 'neumonia', titulo: 'Neumonía', accent: '#a8562e', preguntas: 36,
    load: () => Promise.all([
      import('./neumonia/content.js'),
      import('./neumonia/calculators.js'),
      import('./neumonia/study.js')
    ])
  },
  {
    id: 'insuficiencia-respiratoria-sdra', titulo: 'Insuficiencia Respiratoria y SDRA', accent: '#8a3f5c', preguntas: 36,
    load: () => Promise.all([
      import('./insuficiencia-respiratoria-sdra/content.js'),
      import('./insuficiencia-respiratoria-sdra/calculators.js'),
      import('./insuficiencia-respiratoria-sdra/study.js')
    ])
  },
  {
    id: 'patologia-pleural', titulo: 'Patología Pleural', accent: '#4a5f8c', preguntas: 36,
    load: () => Promise.all([
      import('./patologia-pleural/content.js'),
      import('./patologia-pleural/calculators.js'),
      import('./patologia-pleural/study.js')
    ])
  },
  {
    id: 'enfermedad-intersticial', titulo: 'Enfermedad Pulmonar Intersticial', accent: '#6b4a7a', preguntas: 36,
    load: () => Promise.all([
      import('./enfermedad-intersticial/content.js'),
      import('./enfermedad-intersticial/calculators.js'),
      import('./enfermedad-intersticial/study.js')
    ])
  },
  {
    id: 'hipertension-pulmonar', titulo: 'Hipertensión Pulmonar', accent: '#7a2f5c', preguntas: 36,
    load: () => Promise.all([
      import('./hipertension-pulmonar/content.js'),
      import('./hipertension-pulmonar/calculators.js'),
      import('./hipertension-pulmonar/study.js')
    ])
  },
  {
    id: 'nodulo-cancer-pulmon', titulo: 'Nódulo Pulmonar y Cáncer de Pulmón', accent: '#8c5a2e', preguntas: 36,
    load: () => Promise.all([
      import('./nodulo-cancer-pulmon/content.js'),
      import('./nodulo-cancer-pulmon/calculators.js'),
      import('./nodulo-cancer-pulmon/study.js')
    ])
  },
  {
    id: 'apnea-sueno', titulo: 'Apnea del Sueño', accent: '#2f6b5f', preguntas: 36,
    load: () => Promise.all([
      import('./apnea-sueno/content.js'),
      import('./apnea-sueno/calculators.js'),
      import('./apnea-sueno/study.js')
    ])
  },
  {
    id: 'tuberculosis', titulo: 'Tuberculosis', accent: '#5a6b2e', preguntas: 36,
    load: () => Promise.all([
      import('./tuberculosis/content.js'),
      import('./tuberculosis/calculators.js'),
      import('./tuberculosis/study.js')
    ])
  },
  {
    id: 'sarcoidosis', titulo: 'Sarcoidosis', accent: '#8a4a7a', preguntas: 36,
    load: () => Promise.all([
      import('./sarcoidosis/content.js'),
      import('./sarcoidosis/calculators.js'),
      import('./sarcoidosis/study.js')
    ])
  },
  {
    id: 'bronquiectasias', titulo: 'Bronquiectasias', accent: '#2e6b8a', preguntas: 36,
    load: () => Promise.all([
      import('./bronquiectasias/content.js'),
      import('./bronquiectasias/calculators.js'),
      import('./bronquiectasias/study.js')
    ])
  },
  {
    id: 'bronquitis-aguda', titulo: 'Bronquitis Aguda y Tos', accent: '#7a5a3a', preguntas: 36,
    load: () => Promise.all([
      import('./bronquitis-aguda/content.js'),
      import('./bronquitis-aguda/calculators.js'),
      import('./bronquitis-aguda/study.js')
    ])
  },
  {
    id: 'deterioro-cognitivo-demencias', titulo: 'Deterioro Cognitivo y Demencias', accent: '#4a3f7a', preguntas: 36,
    load: () => Promise.all([
      import('./deterioro-cognitivo-demencias/content.js'),
      import('./deterioro-cognitivo-demencias/calculators.js'),
      import('./deterioro-cognitivo-demencias/study.js')
    ])
  },
  {
    id: 'neuropatias-perifericas', titulo: 'Neuropatías Periféricas y Disautonomía', accent: '#2e6b6b', preguntas: 36,
    load: () => Promise.all([
      import('./neuropatias-perifericas/content.js'),
      import('./neuropatias-perifericas/calculators.js'),
      import('./neuropatias-perifericas/study.js')
    ])
  },
  {
    id: 'guillain-barre-miastenia', titulo: 'Guillain-Barré y Miastenia Gravis', accent: '#8c3a5c', preguntas: 36,
    load: () => Promise.all([
      import('./guillain-barre-miastenia/content.js'),
      import('./guillain-barre-miastenia/calculators.js'),
      import('./guillain-barre-miastenia/study.js')
    ])
  },
  {
    id: 'ela-miopatias', titulo: 'ELA y Enfermedades del Músculo', accent: '#5c5a2e', preguntas: 36,
    load: () => Promise.all([
      import('./ela-miopatias/content.js'),
      import('./ela-miopatias/calculators.js'),
      import('./ela-miopatias/study.js')
    ])
  },
  {
    id: 'meningoencefalitis-infecciosa', titulo: 'Meningoencefalitis Infecciosa', accent: '#7a3f2e', preguntas: 36,
    load: () => Promise.all([
      import('./meningoencefalitis-infecciosa/content.js'),
      import('./meningoencefalitis-infecciosa/calculators.js'),
      import('./meningoencefalitis-infecciosa/study.js')
    ])
  },
  {
    id: 'encefalitis-autoinmune', titulo: 'Encefalitis Autoinmune', accent: '#2e5c7a', preguntas: 36,
    load: () => Promise.all([
      import('./encefalitis-autoinmune/content.js'),
      import('./encefalitis-autoinmune/calculators.js'),
      import('./encefalitis-autoinmune/study.js')
    ])
  },
  {
    id: 'vertigo-sindrome-vestibular', titulo: 'Vértigo y Síndrome Vestibular', accent: '#4a7a5c', preguntas: 36,
    load: () => Promise.all([
      import('./vertigo-sindrome-vestibular/content.js'),
      import('./vertigo-sindrome-vestibular/calculators.js'),
      import('./vertigo-sindrome-vestibular/study.js')
    ])
  },
  {
    id: 'disfuncion-organica-multiple', titulo: 'Disfunción Orgánica Múltiple', accent: '#5a4a8c', preguntas: 36,
    load: () => Promise.all([
      import('./disfuncion-organica-multiple/content.js'),
      import('./disfuncion-organica-multiple/calculators.js'),
      import('./disfuncion-organica-multiple/study.js')
    ])
  },
  {
    id: 'estado-de-choque', titulo: 'Estado de Choque', accent: '#8c2e3a', preguntas: 36,
    load: () => Promise.all([
      import('./estado-de-choque/content.js'),
      import('./estado-de-choque/calculators.js'),
      import('./estado-de-choque/study.js')
    ])
  },
  {
    id: 'lesion-renal-aguda', titulo: 'Lesión Renal Aguda', accent: '#3a6b7a', preguntas: 36,
    load: () => Promise.all([
      import('./lesion-renal-aguda/content.js'),
      import('./lesion-renal-aguda/calculators.js'),
      import('./lesion-renal-aguda/study.js')
    ])
  },
  {
    id: 'soporte-nutricional-critico', titulo: 'Soporte Nutricional del Crítico', accent: '#7a6b2e', preguntas: 36,
    load: () => Promise.all([
      import('./soporte-nutricional-critico/content.js'),
      import('./soporte-nutricional-critico/calculators.js'),
      import('./soporte-nutricional-critico/study.js')
    ])
  },
  {
    id: 'debilidad-adquirida-uci', titulo: 'Debilidad Adquirida en la UCI', accent: '#6b2e6b', preguntas: 36,
    load: () => Promise.all([
      import('./debilidad-adquirida-uci/content.js'),
      import('./debilidad-adquirida-uci/calculators.js'),
      import('./debilidad-adquirida-uci/study.js')
    ])
  },
  {
    id: 'psoriasis', titulo: 'Psoriasis', accent: '#a1442e', preguntas: 36,
    load: () => Promise.all([
      import('./psoriasis/content.js'),
      import('./psoriasis/calculators.js'),
      import('./psoriasis/study.js')
    ])
  },
  {
    id: 'urticaria', titulo: 'Urticaria y angioedema', accent: '#b05a2e', preguntas: 36,
    load: () => Promise.all([
      import('./urticaria/content.js'),
      import('./urticaria/calculators.js'),
      import('./urticaria/study.js')
    ])
  },
  {
    id: 'eccemas', titulo: 'Eccemas: dermatitis atópica y de contacto', accent: '#5c7a3a', preguntas: 36,
    load: () => Promise.all([
      import('./eccemas/content.js'),
      import('./eccemas/calculators.js'),
      import('./eccemas/study.js')
    ])
  },
  {
    id: 'farmacodermias', titulo: 'Farmacodermias y eritrodermia', accent: '#7a3a6b', preguntas: 38,
    load: () => Promise.all([
      import('./farmacodermias/content.js'),
      import('./farmacodermias/calculators.js'),
      import('./farmacodermias/study.js')
    ])
  },
  {
    id: 'ampollosas', titulo: 'Ampollosas autoinmunes', accent: '#4a5a8c', preguntas: 36,
    load: () => Promise.all([
      import('./ampollosas/content.js'),
      import('./ampollosas/calculators.js'),
      import('./ampollosas/study.js')
    ])
  },
  {
    id: 'melanoma', titulo: 'Melanoma', accent: '#4a3a2e', preguntas: 34,
    load: () => Promise.all([
      import('./melanoma/content.js'),
      import('./melanoma/calculators.js'),
      import('./melanoma/study.js')
    ])
  },
  {
    id: 'eritemas-reactivos', titulo: 'Eritemas reactivos, paniculitis y dermatosis neutrofílicas', accent: '#9c3a52', preguntas: 34,
    load: () => Promise.all([
      import('./eritemas-reactivos/content.js'),
      import('./eritemas-reactivos/calculators.js'),
      import('./eritemas-reactivos/study.js')
    ])
  },
  {
    id: 'cancer-cutaneo-no-melanoma', titulo: 'Cáncer cutáneo no melanoma y sarcoma de Kaposi', accent: '#4a6b7a', preguntas: 34,
    load: () => Promise.all([
      import('./cancer-cutaneo-no-melanoma/content.js'),
      import('./cancer-cutaneo-no-melanoma/calculators.js'),
      import('./cancer-cutaneo-no-melanoma/study.js')
    ])
  },
  {
    id: 'manifestaciones-cutaneas-sistemicas', titulo: 'Manifestaciones cutáneas de enfermedad sistémica', accent: '#6b5a8c', preguntas: 40,
    load: () => Promise.all([
      import('./manifestaciones-cutaneas-sistemicas/content.js'),
      import('./manifestaciones-cutaneas-sistemicas/calculators.js'),
      import('./manifestaciones-cutaneas-sistemicas/study.js')
    ])
  },
  {
    id: 'soporte-vital-avanzado', titulo: 'Soporte vital avanzado y RCP', accent: '#8c2e2e', preguntas: 36,
    load: () => Promise.all([
      import('./soporte-vital-avanzado/content.js'),
      import('./soporte-vital-avanzado/calculators.js'),
      import('./soporte-vital-avanzado/study.js')
    ])
  },
  {
    id: 'anafilaxia', titulo: 'Anafilaxia', accent: '#8a3a52', preguntas: 36,
    load: () => Promise.all([
      import('./anafilaxia/content.js'),
      import('./anafilaxia/calculators.js'),
      import('./anafilaxia/study.js')
    ])
  },
  {
    id: 'abdomen-agudo', titulo: 'Abdomen agudo', accent: '#8a5a2e', preguntas: 36,
    load: () => Promise.all([
      import('./abdomen-agudo/content.js'),
      import('./abdomen-agudo/calculators.js'),
      import('./abdomen-agudo/study.js')
    ])
  },
  {
    id: 'supresion-alcoholica', titulo: 'Síndrome de supresión alcohólica', accent: '#6b4a8c', preguntas: 36,
    load: () => Promise.all([
      import('./supresion-alcoholica/content.js'),
      import('./supresion-alcoholica/calculators.js'),
      import('./supresion-alcoholica/study.js')
    ])
  },
  {
    id: 'quemaduras', titulo: 'Quemaduras', accent: '#a0522d', preguntas: 36,
    load: () => Promise.all([
      import('./quemaduras/content.js'),
      import('./quemaduras/calculators.js'),
      import('./quemaduras/study.js')
    ])
  },
  {
    id: 'ahogamiento', titulo: 'Ahogamiento', accent: '#2f5f7a', preguntas: 36,
    load: () => Promise.all([
      import('./ahogamiento/content.js'),
      import('./ahogamiento/calculators.js'),
      import('./ahogamiento/study.js')
    ])
  },
  {
    id: 'broncoaspiracion', titulo: 'Broncoaspiración', accent: '#6b5a2e', preguntas: 36,
    load: () => Promise.all([
      import('./broncoaspiracion/content.js'),
      import('./broncoaspiracion/calculators.js'),
      import('./broncoaspiracion/study.js')
    ])
  },
  {
    id: 'enfermedad-renal-cronica', titulo: 'Enfermedad Renal Crónica', accent: '#35707a', preguntas: 36,
    load: () => Promise.all([
      import('./enfermedad-renal-cronica/content.js'),
      import('./enfermedad-renal-cronica/calculators.js'),
      import('./enfermedad-renal-cronica/study.js')
    ])
  },
  {
    id: 'sodio-potasio-acido-base', titulo: 'Sodio, Potasio y Equilibrio Ácido-Base', accent: '#3a5f8c', preguntas: 36,
    load: () => Promise.all([
      import('./sodio-potasio-acido-base/content.js'),
      import('./sodio-potasio-acido-base/calculators.js'),
      import('./sodio-potasio-acido-base/study.js')
    ])
  },
  {
    id: 'glomerulopatias-sindromes-glomerulares', titulo: 'Glomerulopatías y Síndromes Glomerulares', accent: '#2f6a62', preguntas: 40,
    load: () => Promise.all([
      import('./glomerulopatias-sindromes-glomerulares/content.js'),
      import('./glomerulopatias-sindromes-glomerulares/calculators.js'),
      import('./glomerulopatias-sindromes-glomerulares/study.js')
    ])
  },
  {
    id: 'nefropatia-diabetica-hipertensiva', titulo: 'Nefropatía Diabética e Hipertensiva', accent: '#7a6a2e', preguntas: 40,
    load: () => Promise.all([
      import('./nefropatia-diabetica-hipertensiva/content.js'),
      import('./nefropatia-diabetica-hipertensiva/calculators.js'),
      import('./nefropatia-diabetica-hipertensiva/study.js')
    ])
  },
  {
    id: 'endocarditis-infecciosa', titulo: 'Endocarditis Infecciosa', accent: '#7a2f52', preguntas: 40,
    load: () => Promise.all([
      import('./endocarditis-infecciosa/content.js'),
      import('./endocarditis-infecciosa/calculators.js'),
      import('./endocarditis-infecciosa/study.js')
    ])
  },
  {
    id: 'espirometria', titulo: 'Espirometría y Pruebas de Función Respiratoria', accent: '#2c5f7c', preguntas: 36,
    load: () => Promise.all([
      import('./espirometria/content.js'),
      import('./espirometria/calculators.js'),
      import('./espirometria/study.js')
    ])
  },
  {
    id: 'insuficiencia-cardiaca', titulo: 'Insuficiencia Cardiaca', accent: '#a3364a', preguntas: 40,
    load: () => Promise.all([
      import('./insuficiencia-cardiaca/content.js'),
      import('./insuficiencia-cardiaca/calculators.js'),
      import('./insuficiencia-cardiaca/study.js')
    ])
  },
  {
    id: 'cardiopatia-isquemica', titulo: 'Cardiopatía Isquémica', accent: '#7d3c2a', preguntas: 40,
    load: () => Promise.all([
      import('./cardiopatia-isquemica/content.js'),
      import('./cardiopatia-isquemica/calculators.js'),
      import('./cardiopatia-isquemica/study.js')
    ])
  },
  {
    id: 'fibrilacion-auricular', titulo: 'Fibrilación Auricular', accent: '#6a3f7a', preguntas: 40,
    load: () => Promise.all([
      import('./fibrilacion-auricular/content.js'),
      import('./fibrilacion-auricular/calculators.js'),
      import('./fibrilacion-auricular/study.js')
    ])
  },
  {
    id: 'vih-oportunistas', titulo: 'VIH e Infecciones Oportunistas', accent: '#8a3d62', preguntas: 40,
    load: () => Promise.all([
      import('./vih-oportunistas/content.js'),
      import('./vih-oportunistas/calculators.js'),
      import('./vih-oportunistas/study.js')
    ])
  },
  {
    id: 'enfermedad-tromboembolica-venosa', titulo: 'Enfermedad Tromboembólica Venosa', accent: '#355c7d', preguntas: 40,
    load: () => Promise.all([
      import('./enfermedad-tromboembolica-venosa/content.js'),
      import('./enfermedad-tromboembolica-venosa/calculators.js'),
      import('./enfermedad-tromboembolica-venosa/study.js')
    ])
  },
  {
    id: 'pericarditis-miocarditis', titulo: 'Pericarditis y Miocarditis', accent: '#7a3b4f', preguntas: 40,
    load: () => Promise.all([
      import('./pericarditis-miocarditis/content.js'),
      import('./pericarditis-miocarditis/calculators.js'),
      import('./pericarditis-miocarditis/study.js')
    ])
  },
  {
    id: 'arritmias', titulo: 'Arritmias y Dispositivos', accent: '#2f5d62', preguntas: 40,
    load: () => Promise.all([
      import('./arritmias/content.js'),
      import('./arritmias/calculators.js'),
      import('./arritmias/study.js')
    ])
  },
  {
    id: 'valvulopatias', titulo: 'Valvulopatías', accent: '#6b4c2e', preguntas: 40,
    load: () => Promise.all([
      import('./valvulopatias/content.js'),
      import('./valvulopatias/calculators.js'),
      import('./valvulopatias/study.js')
    ])
  },
  {
    id: 'hta-secundaria', titulo: 'HTA secundaria', accent: '#4f3d6b', preguntas: 40,
    load: () => Promise.all([
      import('./hta-secundaria/content.js'),
      import('./hta-secundaria/calculators.js'),
      import('./hta-secundaria/study.js')
    ])
  },
  {
    id: 'cardiopatias-congenitas-adulto', titulo: 'Cardiopatías congénitas en el adulto', accent: '#2f5d7c', preguntas: 40,
    load: () => Promise.all([
      import('./cardiopatias-congenitas-adulto/content.js'),
      import('./cardiopatias-congenitas-adulto/calculators.js'),
      import('./cardiopatias-congenitas-adulto/study.js')
    ])
  },
  {
    id: 'lupus-eritematoso-sistemico', titulo: 'Lupus eritematoso sistémico', accent: '#8a3b5c', preguntas: 40,
    load: () => Promise.all([
      import('./lupus-eritematoso-sistemico/content.js'),
      import('./lupus-eritematoso-sistemico/calculators.js'),
      import('./lupus-eritematoso-sistemico/study.js')
    ])
  },
  {
    id: 'esclerosis-sistemica', titulo: 'Esclerosis sistémica y fenómeno de Raynaud', accent: '#5a5e7a', preguntas: 40,
    load: () => Promise.all([
      import('./esclerosis-sistemica/content.js'),
      import('./esclerosis-sistemica/calculators.js'),
      import('./esclerosis-sistemica/study.js')
    ])
  },
  {
    id: 'fiebre-origen-desconocido', titulo: 'Fiebre de origen desconocido', accent: '#8a4b2e', preguntas: 40,
    load: () => Promise.all([
      import('./fiebre-origen-desconocido/content.js'),
      import('./fiebre-origen-desconocido/calculators.js'),
      import('./fiebre-origen-desconocido/study.js')
    ])
  },
  {
    id: 'osteoartritis-artritis-septica', titulo: 'Osteoartritis y artritis séptica', accent: '#6b5a3e', preguntas: 40,
    load: () => Promise.all([
      import('./osteoartritis-artritis-septica/content.js'),
      import('./osteoartritis-artritis-septica/calculators.js'),
      import('./osteoartritis-artritis-septica/study.js')
    ])
  },
  {
    id: 'lumbalgia-hernia-canal-estrecho', titulo: 'Lumbalgia, hernia de disco y canal estrecho', accent: '#4f5d73', preguntas: 40,
    load: () => Promise.all([
      import('./lumbalgia-hernia-canal-estrecho/content.js'),
      import('./lumbalgia-hernia-canal-estrecho/calculators.js'),
      import('./lumbalgia-hernia-canal-estrecho/study.js')
    ])
  },
  {
    id: 'artritis-reumatoide', titulo: 'Artritis reumatoide', accent: '#7a3b4f', preguntas: 40,
    load: () => Promise.all([
      import('./artritis-reumatoide/content.js'),
      import('./artritis-reumatoide/calculators.js'),
      import('./artritis-reumatoide/study.js')
    ])
  },
  {
    id: 'espondiloartritis',
    titulo: 'Espondiloartritis axial',
    accent: '#4a5a7a',
    preguntas: 40,
    load: () => Promise.all([
      import('./espondiloartritis/content.js'),
      import('./espondiloartritis/calculators.js'),
      import('./espondiloartritis/study.js')
    ])
  },
  {
    id: 'fibromialgia-partes-blandas',
    titulo: 'Fibromialgia, bursitis y tendinitis',
    accent: '#6b5a7a',
    preguntas: 40,
    load: () => Promise.all([
      import('./fibromialgia-partes-blandas/content.js'),
      import('./fibromialgia-partes-blandas/calculators.js'),
      import('./fibromialgia-partes-blandas/study.js')
    ])
  },
  {
    id: 'miopatias-inflamatorias',
    titulo: 'Miopatías inflamatorias',
    accent: '#6a4a63',
    preguntas: 40,
    load: () => Promise.all([
      import('./miopatias-inflamatorias/content.js'),
      import('./miopatias-inflamatorias/calculators.js'),
      import('./miopatias-inflamatorias/study.js')
    ])
  },
  {
    id: 'infecciones-transmision-sexual',
    titulo: 'Infecciones de transmisión sexual',
    accent: '#6d4a7a',
    preguntas: 40,
    load: () => Promise.all([
      import('./infecciones-transmision-sexual/content.js'),
      import('./infecciones-transmision-sexual/calculators.js'),
      import('./infecciones-transmision-sexual/study.js')
    ])
  },
  {
    id: 'infecciones-piel-tejidos-blandos',
    titulo: 'Infecciones de piel y tejidos blandos',
    accent: '#7a4a35',
    preguntas: 40,
    load: () => Promise.all([
      import('./infecciones-piel-tejidos-blandos/content.js'),
      import('./infecciones-piel-tejidos-blandos/calculators.js'),
      import('./infecciones-piel-tejidos-blandos/study.js')
    ])
  },
  {
    id: 'candidosis',
    titulo: 'Candidosis mucocutánea e invasiva',
    accent: '#5e6b2e',
    preguntas: 40,
    load: () => Promise.all([
      import('./candidosis/content.js'),
      import('./candidosis/calculators.js'),
      import('./candidosis/study.js')
    ])
  },
  {
    id: 'enfermedades-transmitidas-vectores',
    titulo: 'Enfermedades transmitidas por vectores',
    accent: '#2e5e6b',
    preguntas: 40,
    load: () => Promise.all([
      import('./enfermedades-transmitidas-vectores/content.js'),
      import('./enfermedades-transmitidas-vectores/calculators.js'),
      import('./enfermedades-transmitidas-vectores/study.js')
    ])
  },
  {
    id: 'zoonosis-bacterianas-clasicas',
    titulo: 'Brucelosis, fiebre tifoidea, leptospirosis y tétanos',
    accent: '#6b4e2e',
    preguntas: 40,
    load: () => Promise.all([
      import('./zoonosis-bacterianas-clasicas/content.js'),
      import('./zoonosis-bacterianas-clasicas/calculators.js'),
      import('./zoonosis-bacterianas-clasicas/study.js')
    ])
  },
  {
    id: 'parasitosis-intestinales-tisulares',
    titulo: 'Parasitosis intestinales y tisulares',
    accent: '#4f6b3a',
    preguntas: 40,
    load: () => Promise.all([
      import('./parasitosis-intestinales-tisulares/content.js'),
      import('./parasitosis-intestinales-tisulares/calculators.js'),
      import('./parasitosis-intestinales-tisulares/study.js')
    ])
  },
  {
    id: 'lepra',
    titulo: 'Lepra',
    accent: '#7a4a3a',
    preguntas: 40,
    load: () => Promise.all([
      import('./lepra/content.js'),
      import('./lepra/calculators.js'),
      import('./lepra/study.js')
    ])
  },
  {
    id: 'infecciones-tracto-urinario',
    titulo: 'Infecciones del tracto urinario',
    accent: '#8a6d1f',
    preguntas: 40,
    load: () => Promise.all([
      import('./infecciones-tracto-urinario/content.js'),
      import('./infecciones-tracto-urinario/calculators.js'),
      import('./infecciones-tracto-urinario/study.js')
    ])
  },
  {
    id: 'infecciones-osteoarticulares',
    titulo: 'Infecciones osteoarticulares',
    accent: '#4a5d7a',
    preguntas: 40,
    load: () => Promise.all([
      import('./infecciones-osteoarticulares/content.js'),
      import('./infecciones-osteoarticulares/calculators.js'),
      import('./infecciones-osteoarticulares/study.js')
    ])
  },
  {
    id: 'infecciones-neutropenico-trasplantado',
    titulo: 'Infecciones en el neutropénico y el trasplantado',
    accent: '#4f4a7a',
    preguntas: 40,
    load: () => Promise.all([
      import('./infecciones-neutropenico-trasplantado/content.js'),
      import('./infecciones-neutropenico-trasplantado/calculators.js'),
      import('./infecciones-neutropenico-trasplantado/study.js')
    ])
  },
  {
    id: 'micosis-endemicas-oportunistas',
    titulo: 'Micosis endémicas y oportunistas',
    accent: '#8a5a3a',
    preguntas: 40,
    load: () => Promise.all([
      import('./micosis-endemicas-oportunistas/content.js'),
      import('./micosis-endemicas-oportunistas/calculators.js'),
      import('./micosis-endemicas-oportunistas/study.js')
    ])
  },
  {
    id: 'citomegalovirus-toxoplasmosis',
    titulo: 'Citomegalovirus y toxoplasmosis',
    accent: '#3a6b5a',
    preguntas: 40,
    load: () => Promise.all([
      import('./citomegalovirus-toxoplasmosis/content.js'),
      import('./citomegalovirus-toxoplasmosis/calculators.js'),
      import('./citomegalovirus-toxoplasmosis/study.js')
    ])
  },
  {
    id: 'antifosfolipido-sjogren', titulo: 'Síndrome antifosfolípido y síndrome de Sjögren', accent: '#3d6470', preguntas: 40,
    load: () => Promise.all([
      import('./antifosfolipido-sjogren/content.js'),
      import('./antifosfolipido-sjogren/calculators.js'),
      import('./antifosfolipido-sjogren/study.js')
    ])
  },
  {
    id: 'vasculitis-sistemicas', titulo: 'Vasculitis sistémicas', accent: '#7a3b5c', preguntas: 40,
    load: () => Promise.all([
      import('./vasculitis-sistemicas/content.js'),
      import('./vasculitis-sistemicas/calculators.js'),
      import('./vasculitis-sistemicas/study.js')
    ])
  },
  {
    id: 'gota-cristales', titulo: 'Gota y enfermedad por depósito de cristales', accent: '#7d4e24', preguntas: 40,
    load: () => Promise.all([
      import('./gota-cristales/content.js'),
      import('./gota-cristales/calculators.js'),
      import('./gota-cristales/study.js')
    ])
  },
  {
    id: 'equilibrio-acido-base', titulo: 'Equilibrio ácido-base y gasometría', accent: '#2d6b5c', preguntas: 40,
    load: () => Promise.all([
      import('./equilibrio-acido-base/content.js'),
      import('./equilibrio-acido-base/calculators.js'),
      import('./equilibrio-acido-base/study.js')
    ])
  },
  {
    id: 'vacunacion-adulto', titulo: 'Vacunación del Adulto', accent: '#5a4f8c', preguntas: 36,
    load: () => Promise.all([
      import('./vacunacion-adulto/content.js'),
      import('./vacunacion-adulto/calculators.js'),
      import('./vacunacion-adulto/study.js')
    ])
  },
  {
    id: 'factores-riesgo-cardiovascular', titulo: 'Control de Factores de Riesgo Cardiovascular', accent: '#7a3b2e', preguntas: 36,
    load: () => Promise.all([
      import('./factores-riesgo-cardiovascular/content.js'),
      import('./factores-riesgo-cardiovascular/calculators.js'),
      import('./factores-riesgo-cardiovascular/study.js')
    ])
  },
  {
    id: 'depresion-adulto-mayor', titulo: 'Depresión en el adulto mayor', accent: '#5a4e7c', preguntas: 36,
    load: () => Promise.all([
      import('./depresion-adulto-mayor/content.js'),
      import('./depresion-adulto-mayor/calculators.js'),
      import('./depresion-adulto-mayor/study.js')
    ])
  },
  {
    id: 'micosis-superficiales', titulo: 'Micosis superficiales: tiña, pitiriasis versicolor y onicomicosis', accent: '#4a6b3a', preguntas: 36,
    load: () => Promise.all([
      import('./micosis-superficiales/content.js'),
      import('./micosis-superficiales/calculators.js'),
      import('./micosis-superficiales/study.js')
    ])
  },
  {
    id: 'diarreas-invasivas', titulo: 'Shigelosis y otras diarreas bacterianas invasivas', accent: '#8a5a2e', preguntas: 36,
    load: () => Promise.all([
      import('./diarreas-invasivas/content.js'),
      import('./diarreas-invasivas/calculators.js'),
      import('./diarreas-invasivas/study.js')
    ])
  },
  {
    id: 'uso-racional-antimicrobianos', titulo: 'Uso racional de antimicrobianos y resistencia', accent: '#5a4a7a', preguntas: 36,
    load: () => Promise.all([
      import('./uso-racional-antimicrobianos/content.js'),
      import('./uso-racional-antimicrobianos/calculators.js'),
      import('./uso-racional-antimicrobianos/study.js')
    ])
  },
  {
    id: 'infecciones-herpesvirus', titulo: 'Infecciones por herpesvirus', accent: '#7a3f63', preguntas: 36,
    load: () => Promise.all([
      import('./infecciones-herpesvirus/content.js'),
      import('./infecciones-herpesvirus/calculators.js'),
      import('./infecciones-herpesvirus/study.js')
    ])
  },
  {
    id: 'biologia-envejecimiento', titulo: 'Biología del envejecimiento', accent: '#4a6b5d', preguntas: 36,
    load: () => Promise.all([
      import('./biologia-envejecimiento/content.js'),
      import('./biologia-envejecimiento/calculators.js'),
      import('./biologia-envejecimiento/study.js')
    ])
  },
  {
    id: 'depresion-ansiedad', titulo: 'Depresión y ansiedad', accent: '#4a5d7e', preguntas: 36,
    load: () => Promise.all([
      import('./depresion-ansiedad/content.js'),
      import('./depresion-ansiedad/calculators.js'),
      import('./depresion-ansiedad/study.js')
    ])
  },
  {
    id: 'sepsis-posaborto', titulo: 'Sepsis posaborto', accent: '#8c3a3f', preguntas: 56,
    load: () => Promise.all([
      import('./sepsis-posaborto/content.js'),
      import('./sepsis-posaborto/calculators.js'),
      import('./sepsis-posaborto/study.js')
    ])
  },
  {
    id: 'salud-mujer-climaterio', titulo: 'Salud de la mujer: climaterio y anticoncepción', accent: '#b05070', preguntas: 56,
    load: () => Promise.all([
      import('./salud-mujer-climaterio/content.js'),
      import('./salud-mujer-climaterio/calculators.js'),
      import('./salud-mujer-climaterio/study.js')
    ])
  },
  {
    id: 'convulsiones-embarazo', titulo: 'Convulsiones y embarazo', accent: '#6b4f9a', preguntas: 56,
    load: () => Promise.all([
      import('./convulsiones-embarazo/content.js'),
      import('./convulsiones-embarazo/calculators.js'),
      import('./convulsiones-embarazo/study.js')
    ])
  },
  {
    id: 'complicaciones-embarazo', titulo: 'Complicaciones médicas del embarazo y cáncer ginecológico', accent: '#9a4f6a', preguntas: 58,
    load: () => Promise.all([
      import('./complicaciones-embarazo/content.js'),
      import('./complicaciones-embarazo/calculators.js'),
      import('./complicaciones-embarazo/study.js')
    ])
  },
  {
    id: 'depresores-snc', titulo: 'Intoxicación por depresores del SNC', accent: '#4a4e8c', preguntas: 113,
    load: () => Promise.all([
      import('./depresores-snc/content.js'),
      import('./depresores-snc/calculators.js'),
      import('./depresores-snc/study.js')
    ])
  },
  {
    id: 'salicilatos', titulo: 'Intoxicación por salicilatos', accent: '#8a5a2e', preguntas: 92,
    load: () => Promise.all([
      import('./salicilatos/content.js'),
      import('./salicilatos/calculators.js'),
      import('./salicilatos/study.js')
    ])
  },
  {
    id: 'alcoholes-toxicos', titulo: 'Intoxicación por alcoholes tóxicos', accent: '#2f6b6b', preguntas: 62,
    load: () => Promise.all([
      import('./alcoholes-toxicos/content.js'),
      import('./alcoholes-toxicos/calculators.js'),
      import('./alcoholes-toxicos/study.js')
    ])
  },
  {
    id: 'insecticidas-raticidas', titulo: 'Intoxicación por insecticidas y raticidas', accent: '#5a7a3a', preguntas: 47,
    load: () => Promise.all([
      import('./insecticidas-raticidas/content.js'),
      import('./insecticidas-raticidas/calculators.js'),
      import('./insecticidas-raticidas/study.js')
    ])
  },
  {
    id: 'insuficiencia-suprarrenal', titulo: 'Insuficiencia suprarrenal y crisis addisoniana', accent: '#8a5a2b', preguntas: 36,
    load: () => Promise.all([
      import('./insuficiencia-suprarrenal/content.js'),
      import('./insuficiencia-suprarrenal/calculators.js'),
      import('./insuficiencia-suprarrenal/study.js')
    ])
  },
  {
    id: 'sindrome-cushing', titulo: 'Síndrome de Cushing', accent: '#7a3f5c', preguntas: 36,
    load: () => Promise.all([
      import('./sindrome-cushing/content.js'),
      import('./sindrome-cushing/calculators.js'),
      import('./sindrome-cushing/study.js')
    ])
  },
  {
    id: 'trastornos-hipofisarios', titulo: 'Trastornos hipofisarios', accent: '#5d5678', preguntas: 36,
    load: () => Promise.all([
      import('./trastornos-hipofisarios/content.js'),
      import('./trastornos-hipofisarios/calculators.js'),
      import('./trastornos-hipofisarios/study.js')
    ])
  },
  {
    id: 'acromegalia-hiperprolactinemia', titulo: 'Acromegalia e hiperprolactinemia', accent: '#7a5a4a', preguntas: 36,
    load: () => Promise.all([
      import('./acromegalia-hiperprolactinemia/content.js'),
      import('./acromegalia-hiperprolactinemia/calculators.js'),
      import('./acromegalia-hiperprolactinemia/study.js')
    ])
  },
  {
    id: 'sindromes-poliuricos', titulo: 'Síndromes poliúricos (diabetes insípida)', accent: '#3d6a7a', preguntas: 36,
    load: () => Promise.all([
      import('./sindromes-poliuricos/content.js'),
      import('./sindromes-poliuricos/calculators.js'),
      import('./sindromes-poliuricos/study.js')
    ])
  },
  {
    id: 'incidentaloma-suprarrenal', titulo: 'Incidentaloma y neoplasias suprarrenales', accent: '#6b5a3d', preguntas: 36,
    load: () => Promise.all([
      import('./incidentaloma-suprarrenal/content.js'),
      import('./incidentaloma-suprarrenal/calculators.js'),
      import('./incidentaloma-suprarrenal/study.js')
    ])
  },
  {
    id: 'hipogonadismo-ginecomastia', titulo: 'Hipogonadismo y ginecomastia', accent: '#4a6275', preguntas: 36,
    load: () => Promise.all([
      import('./hipogonadismo-ginecomastia/content.js'),
      import('./hipogonadismo-ginecomastia/calculators.js'),
      import('./hipogonadismo-ginecomastia/study.js')
    ])
  },
  {
    id: 'neoplasia-endocrina-multiple', titulo: 'Neoplasia endocrina múltiple y secreción hormonal ectópica', accent: '#6a4f63', preguntas: 36,
    load: () => Promise.all([
      import('./neoplasia-endocrina-multiple/content.js'),
      import('./neoplasia-endocrina-multiple/calculators.js'),
      import('./neoplasia-endocrina-multiple/study.js')
    ])
  },
  {
    id: 'pancreatitis-aguda-cronica', titulo: 'Pancreatitis aguda y crónica', accent: '#a8562a', preguntas: 36,
    load: () => Promise.all([
      import('./pancreatitis-aguda-cronica/content.js'),
      import('./pancreatitis-aguda-cronica/calculators.js'),
      import('./pancreatitis-aguda-cronica/study.js')
    ])
  },
  {
    id: 'trastornos-psicosexuales', titulo: 'Trastornos psicosexuales', accent: '#7a4a63', preguntas: 36,
    load: () => Promise.all([
      import('./trastornos-psicosexuales/content.js'),
      import('./trastornos-psicosexuales/calculators.js'),
      import('./trastornos-psicosexuales/study.js')
    ])
  },
  {
    id: 'esquizofrenia', titulo: 'Esquizofrenia', accent: '#4a5f7a', preguntas: 36,
    load: () => Promise.all([
      import('./esquizofrenia/content.js'),
      import('./esquizofrenia/calculators.js'),
      import('./esquizofrenia/study.js')
    ])
  },
  {
    id: 'sindromes-somatomorfos', titulo: 'Síndromes somatomorfos', accent: '#5a6480', preguntas: 36,
    load: () => Promise.all([
      import('./sindromes-somatomorfos/content.js'),
      import('./sindromes-somatomorfos/calculators.js'),
      import('./sindromes-somatomorfos/study.js')
    ])
  },
  {
    id: 'anorexia-nerviosa', titulo: 'Anorexia nerviosa', accent: '#6a5570', preguntas: 36,
    load: () => Promise.all([
      import('./anorexia-nerviosa/content.js'),
      import('./anorexia-nerviosa/calculators.js'),
      import('./anorexia-nerviosa/study.js')
    ])
  },
  {
    id: 'sueno-adicciones-suicidio', titulo: 'Sueño, adicciones y riesgo suicida', accent: '#3f5f73', preguntas: 36,
    load: () => Promise.all([
      import('./sueno-adicciones-suicidio/content.js'),
      import('./sueno-adicciones-suicidio/calculators.js'),
      import('./sueno-adicciones-suicidio/study.js')
    ])
  },
  {
    id: 'rinitis-alergica',
    titulo: 'Rinitis alérgica',
    accent: '#3f6a63',
    preguntas: 36,
    load: () => Promise.all([
      import('./rinitis-alergica/content.js'),
      import('./rinitis-alergica/calculators.js'),
      import('./rinitis-alergica/study.js')
    ])
  },
  {
    id: 'otorrinolaringologia-basica',
    titulo: 'Otorrinolaringología básica',
    accent: '#7a5540',
    preguntas: 36,
    load: () => Promise.all([
      import('./otorrinolaringologia-basica/content.js'),
      import('./otorrinolaringologia-basica/calculators.js'),
      import('./otorrinolaringologia-basica/study.js')
    ])
  },
  {
    id: 'oftalmologia-basica',
    titulo: 'Oftalmología básica',
    accent: '#2f6673',
    preguntas: 36,
    load: () => Promise.all([
      import('./oftalmologia-basica/content.js'),
      import('./oftalmologia-basica/calculators.js'),
      import('./oftalmologia-basica/study.js')
    ])
  },
  {
    id: 'coriorretinitis',
    titulo: 'Coriorretinitis',
    accent: '#6b3d5a',
    preguntas: 36,
    load: () => Promise.all([
      import('./coriorretinitis/content.js'),
      import('./coriorretinitis/calculators.js'),
      import('./coriorretinitis/study.js')
    ])
  },
  {
    id: 'laberintitis',
    titulo: 'Laberintitis',
    accent: '#2e5a6b',
    preguntas: 36,
    load: () => Promise.all([
      import('./laberintitis/content.js'),
      import('./laberintitis/calculators.js'),
      import('./laberintitis/study.js')
    ])
  },
  {
    id: 'cancer-laringe',
    titulo: 'Cáncer de laringe',
    accent: '#7a3b2e',
    preguntas: 36,
    load: () => Promise.all([
      import('./cancer-laringe/content.js'),
      import('./cancer-laringe/calculators.js'),
      import('./cancer-laringe/study.js')
    ])
  },
  {
    id: 'enfermedad-renal-poliquistica',
    titulo: 'Enfermedad renal poliquística',
    accent: '#3b6a7d',
    preguntas: 36,
    load: () => Promise.all([
      import('./enfermedad-renal-poliquistica/content.js'),
      import('./enfermedad-renal-poliquistica/calculators.js'),
      import('./enfermedad-renal-poliquistica/study.js')
    ])
  },
  {
    id: 'nefropatia-tubulointersticial',
    titulo: 'Nefropatía túbulo-intersticial',
    accent: '#3b6a7d',
    preguntas: 36,
    load: () => Promise.all([
      import('./nefropatia-tubulointersticial/content.js'),
      import('./nefropatia-tubulointersticial/calculators.js'),
      import('./nefropatia-tubulointersticial/study.js')
    ])
  },
  {
    id: 'nefrotoxicidad-farmacos',
    titulo: 'Nefrotoxicidad por fármacos',
    accent: '#7a4a2e',
    preguntas: 36,
    load: () => Promise.all([
      import('./nefrotoxicidad-farmacos/content.js'),
      import('./nefrotoxicidad-farmacos/calculators.js'),
      import('./nefrotoxicidad-farmacos/study.js')
    ])
  },
  {
    id: 'litiasis-obstructiva',
    titulo: 'Litiasis urinaria y nefropatía obstructiva',
    accent: '#5b5a8a',
    preguntas: 36,
    load: () => Promise.all([
      import('./litiasis-obstructiva/content.js'),
      import('./litiasis-obstructiva/calculators.js'),
      import('./litiasis-obstructiva/study.js')
    ])
  },
  {
    id: 'hemodialisis-dialisis-peritoneal',
    titulo: 'Hemodiálisis y diálisis peritoneal',
    accent: '#2f5f73',
    preguntas: 36,
    load: () => Promise.all([
      import('./hemodialisis-dialisis-peritoneal/content.js'),
      import('./hemodialisis-dialisis-peritoneal/calculators.js'),
      import('./hemodialisis-dialisis-peritoneal/study.js')
    ])
  },
  {
    id: 'terapias-reemplazo-renal-continuas',
    titulo: 'Terapias de reemplazo renal continuas',
    accent: '#35607a',
    preguntas: 36,
    load: () => Promise.all([
      import('./terapias-reemplazo-renal-continuas/content.js'),
      import('./terapias-reemplazo-renal-continuas/calculators.js'),
      import('./terapias-reemplazo-renal-continuas/study.js')
    ])
  },
  {
    id: 'hipertransaminasemia-critico',
    titulo: 'Transaminasas Altas en el Paciente Crítico',
    accent: '#8c3f2e',
    preguntas: 33,
    load: () => Promise.all([
      import('./hipertransaminasemia-critico/content.js'),
      import('./hipertransaminasemia-critico/calculators.js'),
      import('./hipertransaminasemia-critico/study.js')
    ])
  },
  {
    id: 'pruebas-hepaticas-ictericia',
    titulo: 'Pruebas Hepáticas e Ictericia',
    accent: '#8a6a1f',
    preguntas: 35,
    load: () => Promise.all([
      import('./pruebas-hepaticas-ictericia/content.js'),
      import('./pruebas-hepaticas-ictericia/calculators.js'),
      import('./pruebas-hepaticas-ictericia/study.js')
    ])
  },
  {
    id: 'electrocardiograma',
    titulo: 'Electrocardiograma',
    accent: '#8a2f45',
    preguntas: 40,
    load: () => Promise.all([
      import('./electrocardiograma/content.js'),
      import('./electrocardiograma/calculators.js'),
      import('./electrocardiograma/study.js')
    ])
  },
  {
    id: 'seguridad-paciente-calidad',
    titulo: 'Seguridad del paciente y calidad de la atención',
    accent: '#2f6b5e',
    preguntas: 40,
    load: () => Promise.all([
      import('./seguridad-paciente-calidad/content.js'),
      import('./seguridad-paciente-calidad/calculators.js'),
      import('./seguridad-paciente-calidad/study.js')
    ])
  },
  {
    id: 'razonamiento-clinico',
    titulo: 'Razonamiento clínico y diagnóstico',
    accent: '#6b3f6e',
    preguntas: 40,
    load: () => Promise.all([
      import('./razonamiento-clinico/content.js'),
      import('./razonamiento-clinico/calculators.js'),
      import('./razonamiento-clinico/study.js')
    ])
  },
  {
    id: 'metodologia-bioestadistica',
    titulo: 'Metodología y bioestadística clínica',
    accent: '#4a5a8a',
    preguntas: 40,
    load: () => Promise.all([
      import('./metodologia-bioestadistica/content.js'),
      import('./metodologia-bioestadistica/calculators.js'),
      import('./metodologia-bioestadistica/study.js')
    ])
  },
  {
    id: 'ecografia-pocus',
    titulo: 'Ultrasonido a pie de cama (POCUS)',
    accent: '#1f5f7a',
    preguntas: 40,
    load: () => Promise.all([
      import('./ecografia-pocus/content.js'),
      import('./ecografia-pocus/calculators.js'),
      import('./ecografia-pocus/study.js')
    ])
  },
  {
    id: 'radiografia-abdomen-tomografia',
    titulo: 'Radiografía de abdomen y tomografía básica',
    accent: '#5a4a7a',
    preguntas: 36,
    load: () => Promise.all([
      import('./radiografia-abdomen-tomografia/content.js'),
      import('./radiografia-abdomen-tomografia/calculators.js'),
      import('./radiografia-abdomen-tomografia/study.js')
    ])
  },
  {
    id: 'radiografia-torax',
    titulo: 'Radiografía de tórax',
    accent: '#3d5a73',
    preguntas: 36,
    load: () => Promise.all([
      import('./radiografia-torax/content.js'),
      import('./radiografia-torax/calculators.js'),
      import('./radiografia-torax/study.js')
    ])
  },
  {
    id: 'accesos-venosos-centrales',
    titulo: 'Colocación de accesos venosos centrales',
    accent: '#2f5d8a',
    preguntas: 36,
    load: () => Promise.all([
      import('./accesos-venosos-centrales/content.js'),
      import('./accesos-venosos-centrales/calculators.js'),
      import('./accesos-venosos-centrales/study.js')
    ])
  },
  {
    id: 'paracentesis-toracocentesis-puncion-lumbar',
    titulo: 'Paracentesis, toracocentesis y punción lumbar',
    accent: '#3b6a78',
    preguntas: 36,
    load: () => Promise.all([
      import('./paracentesis-toracocentesis-puncion-lumbar/content.js'),
      import('./paracentesis-toracocentesis-puncion-lumbar/calculators.js'),
      import('./paracentesis-toracocentesis-puncion-lumbar/study.js')
    ])
  },
  {
    id: 'prostata-neoplasias-urologicas',
    titulo: 'Próstata y neoplasias urológicas',
    accent: '#4f6272',
    preguntas: 36,
    load: () => Promise.all([
      import('./prostata-neoplasias-urologicas/content.js'),
      import('./prostata-neoplasias-urologicas/calculators.js'),
      import('./prostata-neoplasias-urologicas/study.js')
    ])
  },
  {
    id: 'trasplante-renal',
    titulo: 'Trasplante renal',
    accent: '#7a4a5e',
    preguntas: 36,
    load: () => Promise.all([
      import('./trasplante-renal/content.js'),
      import('./trasplante-renal/calculators.js'),
      import('./trasplante-renal/study.js')
    ])
  },
  {
    id: 'cancer-mama',
    titulo: 'Cáncer de mama',
    accent: '#9a3f68',
    preguntas: 38,
    load: () => Promise.all([
      import('./cancer-mama/content.js'),
      import('./cancer-mama/calculators.js'),
      import('./cancer-mama/study.js')
    ])
  },
  {
    id: 'cardiopatia-embarazo',
    titulo: 'Cardiopatía y embarazo',
    accent: '#a0455a',
    preguntas: 38,
    load: () => Promise.all([
      import('./cardiopatia-embarazo/content.js'),
      import('./cardiopatia-embarazo/calculators.js'),
      import('./cardiopatia-embarazo/study.js')
    ])
  },
  {
    id: 'tiroiditis-posparto',
    titulo: 'Tiroiditis posparto',
    accent: '#3d6a7a',
    preguntas: 38,
    load: () => Promise.all([
      import('./tiroiditis-posparto/content.js'),
      import('./tiroiditis-posparto/calculators.js'),
      import('./tiroiditis-posparto/study.js')
    ])
  },
  {
    id: 'polifarmacia-deprescripcion', titulo: 'Polifarmacia y deprescripción', accent: '#4f5f7a', preguntas: 36,
    load: () => Promise.all([
      import('./polifarmacia-deprescripcion/content.js'),
      import('./polifarmacia-deprescripcion/calculators.js'),
      import('./polifarmacia-deprescripcion/study.js')
    ])
  },
  {
    id: 'caidas-fragilidad-sarcopenia', titulo: 'Caídas, Fragilidad y Sarcopenia', accent: '#4f6b3a', preguntas: 36,
    load: () => Promise.all([
      import('./caidas-fragilidad-sarcopenia/content.js'),
      import('./caidas-fragilidad-sarcopenia/calculators.js'),
      import('./caidas-fragilidad-sarcopenia/study.js')
    ])
  },
  {
    id: 'valoracion-geriatrica-integral', titulo: 'Valoración Geriátrica Integral', accent: '#5a4e7c', preguntas: 36,
    load: () => Promise.all([
      import('./valoracion-geriatrica-integral/content.js'),
      import('./valoracion-geriatrica-integral/calculators.js'),
      import('./valoracion-geriatrica-integral/study.js')
    ])
  }
];

function compose(c, calc, study) {
  return {
    meta: c.meta,
    content: c.content,
    bibliografia: c.bibliografia,
    compCites: c.compCites,
    estigmas: c.estigmas,
    biopsia: c.biopsia,
    escalaRefs: c.escalaRefs,
    escalaCalc: c.escalaCalc,
    compGroups: c.compGroups,
    categories: c.categories,
    arbol: c.arbol,
    definicionText: c.definicionText,
    definicionCite: c.definicionCite,
    diagCites: c.diagCites,
    estigmasTitulo: c.estigmasTitulo,
    biopsiaTitulo: c.biopsiaTitulo,
    clasificacionCite: c.clasificacionCite,
    seguimientoCite: c.seguimientoCite,
    figuras: c.figuras,
    figurasClasificacion: c.figurasClasificacion,
    figurasDefinicion: c.figurasDefinicion,
    modalLabels: c.modalLabels,
    diagnosticoIntro: c.diagnosticoIntro,
    complicacionesIntro: c.complicacionesIntro,
    calculators: calc.calculators || [],
    combinedNote: calc.combinedNote || null,
    study: {
      quiz: study.quiz || [],
      flashcards: study.flashcards || [],
      caseSteps: study.caseSteps || [],
      caseSummary: study.caseSummary
    }
  };
}

const cache = {};
export async function loadTopic(id) {
  const entry = registry.find(t => t.id === id);
  if (!entry) return null;
  if (cache[id]) return cache[id];
  try {
    const [c, calc, study] = await entry.load();
    cache[id] = compose(c, calc, study);
    return cache[id];
  } catch (e) {
    console.error('No se pudo cargar el tema', id, e);
    return null;
  }
}
