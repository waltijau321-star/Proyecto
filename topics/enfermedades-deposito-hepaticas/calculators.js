// topics/enfermedades-deposito-hepaticas/calculators.js - ferritina alta, sangrías, Leipzig, falla aguda por Wilson y dosis con meta de cobre.
// Fuentes: ver bibliografia[] de content.js. depHierro: [1], [2], [3]. depSangria: [1]. depLeipzig: [4]. depFalla: [4], [5]. depCobre: [5], [4].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const revisa = (titulo, d) => ({ nivel: 'revisar', titulo, color: C_AMBAR, detalle: [d] });
const dec = x => String(Math.round(x * 100) / 100);
const a50 = x => Math.round(x / 50) * 50;

export const calculators = [
  {
    key: 'depHierro',
    title: 'Ferritina alta: ¿qué sigue?',
    accent: '#9a5b2c',
    subtitle: 'Con la saturación y el gen, si ya lo tienes',
    incompleteMsg: 'Escribe ferritina, saturación y sexo.',
    fields: [
      { name: 'fer', id: 'depHiF', label: 'Ferritina (µg/L o ng/mL)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'sat', id: 'depHiS', label: 'Saturación de transferrina (%)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'sexo', id: 'depHiX', label: 'Paciente', type: 'select', options: ops([['', 'Elegir'], ['f', 'Mujer, antes de la menopausia'], ['m', 'Hombre, o mujer tras la menopausia']]) },
      { name: 'gen', id: 'depHiG', label: 'Gen HFE', type: 'select', required: false, options: ops([['', 'No se ha pedido'], ['cc', 'Dos copias de C282Y'], ['ch', 'C282Y con H63D, o dos copias de H63D'], ['otro', 'Una sola copia, o ninguna']]) },
      { name: 'anemia', id: 'depHiA', label: 'Anemia, reticulocitos altos o transfusiones repetidas', type: 'checkbox' },
      { name: 'higado', id: 'depHiH', label: 'Transaminasas altas o hígado grande', type: 'checkbox' },
      { name: 'agudo', id: 'depHiI', label: 'Infección, inflamación o daño hepático agudo en este momento', type: 'checkbox' }
    ],
    compute: v => {
      const fer = num(v.fer), sat = num(v.sat);
      if (fer == null || sat == null || !v.sexo) return null;
      if (sat < 1 || sat > 100) return revisa('Revisa la saturación', 'Va en porcentaje, de 1 a 100.');
      if (fer < 1 || fer > 100000) return revisa('Revisa la ferritina', 'Va en µg/L, que es igual a ng/mL.');
      const f = v.sexo === 'f', corteF = f ? 200 : 300, corteS = f ? 45 : 50;
      const ferAlta = fer > corteF, satAlta = sat > 45, dano = fer > 1000 || !!v.higado;
      const fib = dano ? ['Buscar fibrosis: elastografía, y biopsia si queda duda.'] : ['Ferritina de 1000 o menos, enzimas y tamaño normales: fibrosis avanzada muy improbable.'];
      if (v.agudo && v.gen !== 'cc') return { nivel: 'repetir', ferAlta, satAlta, titulo: 'Repetir cuando pase el cuadro agudo', color: C_AMBAR, detalle: ['La inflamación y el daño hepático suben la ferritina; el daño hepático también sube la saturación.', ...(fer >= 3000 ? ['Ferritina muy alta con fiebre y citopenias: pensar en síndrome hemofagocítico.'] : [])] };
      if (v.anemia && satAlta) return { nivel: 'sangre', ferAlta, satAlta, titulo: 'Pensar primero en la sangre', color: C_ROJO, detalle: ['Anemia con saturación alta: talasemia, hemólisis, mielodisplasia o transfusiones.', 'No se trata con sangrías de entrada. Consultar a hematología.'] };
      if (v.gen === 'cc') {
        if (ferAlta && sat > corteS) return { nivel: 'hemocromatosis', ferAlta, satAlta, titulo: 'Hemocromatosis: empezar sangrías', color: C_ROJO, detalle: ['Dos copias de C282Y con hierro alto bastan para el diagnóstico.', ...fib, 'Estudiar a hermanos, padres e hijos adultos.'] };
        if (ferAlta) return { nivel: 'cofactor', ferAlta, satAlta, titulo: 'Tiene el gen, pero algo más sube la ferritina', color: C_AMBAR, detalle: [`Saturación de ${dec(sat)} %: no llega al corte de más de ${corteS} %.`, 'Buscar alcohol, hígado graso o inflamación. Medir hierro en resonancia si hay duda.'] };
        return { nivel: 'vigilar', ferAlta, satAlta, titulo: 'Tiene el gen y todavía no acumula', color: C_VERDE, detalle: ['Vigilar ferritina y saturación con el tiempo.', 'Puede donar sangre si el banco lo acepta.', 'Estudiar a la familia.'] };
      }
      if (!ferAlta && !satAlta) return { nivel: 'normal', ferAlta, satAlta, titulo: 'Sin datos de exceso de hierro', color: C_VERDE, detalle: [`Para este paciente, ferritina alta es más de ${corteF} µg/L.`] };
      if (satAlta) {
        if (v.gen === 'ch' || v.gen === 'otro') return ferAlta
          ? { nivel: 'resonancia', ferAlta, satAlta, titulo: 'El gen no lo explica: medir el hierro', color: C_AMBAR, detalle: ['Resonancia de hígado para confirmar si sobra hierro.', 'Buscar alcohol, hígado graso, diabetes y cirrosis.', 'Si sobra hierro sin otra causa: secuenciar los demás genes y empezar a quitarlo.', ...(dano ? ['Buscar fibrosis: elastografía.'] : [])] }
          : { nivel: 'repetirSat', ferAlta, satAlta, titulo: 'Saturación alta con ferritina normal', color: C_AZUL, detalle: ['Repetir la saturación. Revisar suplementos, alcohol y función del hígado.', 'Vigilar la ferritina.'] };
        return { nivel: 'gen', ferAlta, satAlta, titulo: 'Pedir el gen HFE', color: C_ROJO, detalle: ['Confirmar antes la saturación con otra muestra.', ...(ferAlta ? (dano ? ['Mientras llega: elastografía.'] : []) : ['La ferritina todavía es normal: la saturación sube años antes.']), 'La cirrosis y el alcohol también suben la saturación.'] };
      }
      const g = fer > 1000 ? 3 : fer >= 550 ? 2 : 1;
      return { nivel: 'otraCausa', grado: g, ferAlta, satAlta, titulo: 'Buscar otra causa: el gen no toca', color: C_AMBAR, detalle: ['En orden: alcohol, hígado graso y síndrome metabólico, inflamación, enfermedad de la sangre.', `Si resulta metabólica, sería grado ${g} de 3.`, 'Tres meses de cambios en el estilo de vida y repetir.', ...(fer > 1000 ? ['Con más de 1000, medir el hierro en resonancia y buscar fibrosis.'] : [])] };
    },
    format: r => formatear(r, 'Cortes de la guía EASL de 2022 y grados del consenso de 2023.')
  },
  {
    key: 'depSangria',
    title: '¿Toca sangrar hoy?',
    accent: '#8c2e3a',
    subtitle: 'Hemocromatosis ya confirmada',
    incompleteMsg: 'Elige la fase y escribe hemoglobina y ferritina.',
    fields: [
      { name: 'fase', id: 'depSaF', label: 'Fase', type: 'select', options: ops([['', 'Elegir'], ['ind', 'Bajar el hierro (aún no llega a 50)'], ['man', 'Mantenimiento']]) },
      { name: 'hb', id: 'depSaH', label: 'Hemoglobina de hoy (g/dL)', type: 'number', min: 0, step: 0.1, row: 'a' },
      { name: 'fer', id: 'depSaE', label: 'Última ferritina (µg/L)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'emb', id: 'depSaB', label: 'Está embarazada', type: 'checkbox' }
    ],
    compute: v => {
      const hb = num(v.hb), fer = num(v.fer);
      if (!v.fase || hb == null || fer == null) return null;
      if (hb < 3 || hb > 25) return revisa('Revisa la hemoglobina', 'Va en g/dL. Si está en g/L, divide entre 10.');
      if (fer < 1 || fer > 100000) return revisa('Revisa la ferritina', 'Va en µg/L, que es igual a ng/mL.');
      if (v.emb) return { nivel: 'embarazo', titulo: 'Pausar en el embarazo', color: C_AZUL, detalle: ['El embarazo gasta hierro: en la mayoría se pueden detener.', 'Si hay cirrosis o corazón afectado, decidir con el especialista.'] };
      if (hb < 11) return { nivel: 'pausa', titulo: 'Hoy no: pausar', color: C_ROJO, detalle: ['Hemoglobina menor de 11 g/dL.', 'Revisar folato, vitamina B12 y si hay sangrado.', 'Retomar cuando suba. No dar hierro.'] };
      if (v.fase === 'ind') {
        if (fer <= 50) return { nivel: 'meta', titulo: 'Llegó a la meta', color: C_VERDE, detalle: ['Pasar a mantenimiento: ferritina entre 50 y 100.', 'Primera ferritina de control, y después cada 6 meses.'] };
        const cada = fer < 200 ? 'Ferritina cada 1 o 2 sangrías: ya está por debajo de 200.' : 'Ferritina cada mes o cada 4 sangrías.';
        if (hb < 12) return { nivel: 'espaciar', titulo: 'Espaciar las sangrías', color: C_AMBAR, detalle: ['Hemoglobina entre 11 y 12 g/dL: más tiempo entre una y otra.', 'Revisar folato y vitamina B12.', cada] };
        return { nivel: 'sangrar', titulo: 'Sí: sacar 400 a 500 mL', color: C_VERDE, detalle: ['Cada 1 o 2 semanas, según peso y tolerancia.', cada, 'Meta: 50 µg/L.'] };
      }
      if (fer < 50) return { nivel: 'esperar', titulo: 'Esperar: hay poco hierro guardado', color: C_AZUL, detalle: ['Espaciar las sangrías y repetir la ferritina.', 'Si cada vez necesita menos, buscar un sangrado u otra causa.'] };
      if (fer <= 100) return { nivel: 'enMeta', titulo: 'En meta: seguir igual', color: C_VERDE, detalle: ['Mantener el ritmo que lleva, por lo común 2 a 6 al año.', 'Ferritina cada 6 meses.'] };
      return { nivel: hb < 12 ? 'manEspaciar' : 'manSangrar', titulo: hb < 12 ? 'Sobra hierro, pero la hemoglobina va justa' : 'Sí: tocan sangrías', color: C_AMBAR, detalle: [...(hb < 12 ? ['Hemoglobina entre 11 y 12 g/dL: ir más despacio y buscar la causa.'] : ['Sacar 400 a 500 mL y acortar el intervalo hasta volver a 50 a 100.']), 'Preguntar por suplementos de hierro y vitamina C.', 'Repetir la ferritina.'] };
    },
    format: r => formatear(r, 'Guía EASL de 2022. La guía británica baja más, a 20 o 30 µg/L, en la primera fase.')
  },
  {
    key: 'depLeipzig',
    title: 'Puntaje de Leipzig para Wilson',
    accent: '#2f6f6a',
    subtitle: 'Suma lo que ya tengas',
    incompleteMsg: 'Elige el resultado de la ceruloplasmina y el de la lámpara de hendidura.',
    fields: [
      { name: 'cer', id: 'depLeC', label: 'Ceruloplasmina', type: 'select', options: ops([['', 'Elegir'], ['0', 'Más de 20 mg/dL'], ['1', 'De 10 a 20 mg/dL'], ['2', 'Menos de 10 mg/dL']]) },
      { name: 'kf', id: 'depLeK', label: 'Anillo de Kayser-Fleischer', type: 'select', options: ops([['', 'Elegir'], ['2', 'Presente'], ['0', 'Ausente'], ['nd', 'No se ha buscado']]) },
      { name: 'neu', id: 'depLeN', label: 'Síntomas neurológicos, o resonancia típica', type: 'select', required: false, options: ops([['0', 'No'], ['1', 'Leves'], ['2', 'Graves, o resonancia típica']]) },
      { name: 'ori', id: 'depLeO', label: 'Cobre en orina de 24 horas', type: 'select', required: false, options: ops([['nd', 'No se ha medido'], ['0', 'Normal'], ['1', 'De 1 a 2 veces el límite'], ['2', 'Más de 2 veces el límite']]) },
      { name: 'hig', id: 'depLeH', label: 'Cobre en biopsia de hígado (tejido seco)', type: 'select', required: false, options: ops([['nd', 'No se ha medido'], ['-1', 'Normal: menos de 50 µg/g'], ['1', 'De 50 a 250 µg/g'], ['2', 'Más de 250 µg/g'], ['r', 'Solo tinción: gránulos de rodanina']]) },
      { name: 'gen', id: 'depLeG', label: 'Gen ATP7B', type: 'select', required: false, options: ops([['nd', 'No se ha pedido'], ['0', 'Sin variantes'], ['1', 'Variante en un cromosoma'], ['4', 'Variante en los dos cromosomas']]) },
      { name: 'hem', id: 'depLeM', label: 'Anemia hemolítica con Coombs negativo', type: 'checkbox' },
      { name: 'conf', id: 'depLeX', label: 'Tiene hepatitis aguda o colestasis', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.cer || !v.kf) return null;
      const p = x => (x == null || x === '' || x === 'nd' ? 0 : x === 'r' ? 1 : Number(x));
      const total = p(v.cer) + p(v.kf) + p(v.neu) + p(v.ori) + p(v.hig) + p(v.gen) + (v.hem ? 1 : 0);
      const falta = [v.kf === 'nd' && 'lámpara de hendidura', (!v.ori || v.ori === 'nd') && 'cobre en orina de 24 horas', (!v.gen || v.gen === 'nd') && 'gen ATP7B', (!v.hig || v.hig === 'nd') && 'cobre en biopsia'].filter(Boolean);
      const cuidado = v.conf && (p(v.ori) > 0 || p(v.hig) > 0) ? ['La hepatitis aguda sube el cobre en orina y la colestasis, el del hígado: esos puntos pueden sobrar.'] : [];
      const sigue = falta.length && total < 4 ? [`Falta: ${falta.join(', ')}.`] : [];
      if (total >= 4) return { nivel: 'si', total, titulo: `${total} puntos: es enfermedad de Wilson`, color: C_ROJO, detalle: [...cuidado, 'Tratamiento de por vida, con o sin síntomas.', 'Estudiar a todos los hermanos.'] };
      if (total === 3) return { nivel: 'posible', total, titulo: '3 puntos: posible, faltan pruebas', color: C_AMBAR, detalle: [...sigue, ...cuidado, 'Enviar con hepatología.'] };
      return { nivel: falta.length > 1 ? 'incompleto' : 'no', total, titulo: falta.length > 1 ? `${total} ${total === 1 ? 'punto' : 'puntos'}, pero faltan pruebas` : `${total} ${total === 1 ? 'punto' : 'puntos'}: muy improbable`, color: falta.length > 1 ? C_AMBAR : C_VERDE, detalle: [...sigue, ...cuidado, falta.length > 1 ? 'No lo descartes todavía si la sospecha es alta.' : 'Buscar otra causa.'] };
    },
    format: r => formatear(r, 'Reunión de Leipzig de 2001, como la publica la guía EASL. Lo que no se ha medido cuenta cero.')
  },
  {
    key: 'depFalla',
    title: 'Falla hepática aguda: ¿es Wilson?',
    accent: '#8c2e3a',
    subtitle: 'Dos cocientes y el índice de trasplante',
    incompleteMsg: 'Escribe bilirrubina, fosfatasa, AST y ALT.',
    fields: [
      { name: 'bili', id: 'depFaB', label: 'Bilirrubina total (mg/dL)', type: 'number', min: 0, step: 0.1, row: 'a' },
      { name: 'fa', id: 'depFaP', label: 'Fosfatasa alcalina (U/L)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'ast', id: 'depFaA', label: 'AST (U/L)', type: 'number', min: 0, step: 1, row: 'b' },
      { name: 'alt', id: 'depFaL', label: 'ALT (U/L)', type: 'number', min: 0, step: 1, row: 'b' },
      { type: 'note', text: 'Con estos tres se calcula además el índice de trasplante:' },
      { name: 'inr', id: 'depFaI', label: 'INR', type: 'number', min: 0, step: 0.1, required: false, row: 'c' },
      { name: 'leu', id: 'depFaU', label: 'Leucocitos (miles por µL)', type: 'number', min: 0, step: 0.1, required: false, row: 'c' },
      { name: 'alb', id: 'depFaG', label: 'Albúmina (g/dL)', type: 'number', min: 0, step: 0.1, required: false },
      { name: 'hem', id: 'depFaH', label: 'Anemia hemolítica con Coombs negativo', type: 'checkbox' }
    ],
    compute: v => {
      const bili = num(v.bili), fa = num(v.fa), ast = num(v.ast), alt = num(v.alt), inr = num(v.inr), leu = num(v.leu), alb = num(v.alb);
      if (bili == null || fa == null || ast == null || alt == null) return null;
      if (bili <= 0 || bili > 90) return revisa('Revisa la bilirrubina', 'Va en mg/dL. Si está en µmol/L, divide entre 17.1.');
      if (fa <= 0 || ast <= 0 || alt <= 0) return revisa('Revisa las enzimas', 'Deben ser mayores de cero.');
      if (inr != null && (inr < 0.5 || inr > 25)) return revisa('Revisa el INR', 'El valor no parece posible.');
      if (leu != null && (leu <= 0 || leu > 200)) return revisa('Revisa los leucocitos', 'Van en miles: 12,500 se escribe 12.5.');
      if (alb != null && (alb < 0.5 || alb > 7)) return revisa('Revisa la albúmina', 'Va en g/dL. Si está en g/L, divide entre 10.');
      const c1 = fa / bili, c2 = ast / alt, si1 = c1 < 4, si2 = c2 > 2.2;
      const umol = Math.round(bili * 17.1), A = Math.round(ast), g = alb == null ? null : Math.round(alb * 10);
      const r1 = inr == null ? null : Math.round(inr * 10) / 10, l1 = leu == null ? null : Math.round(leu * 10) / 10;
      const pb = umol > 300 ? 4 : umol > 200 ? 3 : umol > 150 ? 2 : umol >= 100 ? 1 : 0;
      const pa = A > 400 ? 4 : A > 300 ? 3 : A > 150 ? 2 : A >= 100 ? 1 : 0;
      const completo = inr != null && leu != null && alb != null;
      const pi = r1 == null ? 0 : r1 > 2.4 ? 4 : r1 >= 2 ? 3 : r1 >= 1.7 ? 2 : r1 >= 1.3 ? 1 : 0;
      const pl = l1 == null ? 0 : l1 > 15.3 ? 4 : l1 >= 10.4 ? 3 : l1 >= 8.4 ? 2 : l1 >= 6.8 ? 1 : 0;
      const pg = g == null ? 0 : g < 21 ? 4 : g < 25 ? 3 : g < 34 ? 2 : g < 45 ? 1 : 0;
      const indice = pb + pa + pi + pl + pg;
      const det = [`Fosfatasa entre bilirrubina: ${dec(c1)} (${si1 ? 'apoya' : 'no apoya'}; corte, menos de 4).`, `AST entre ALT: ${dec(c2)} (${si2 ? 'apoya' : 'no apoya'}; corte, más de 2.2).`];
      const n = (si1 ? 1 : 0) + (si2 ? 1 : 0) + (v.hem ? 1 : 0);
      const tx = indice >= 11
        ? [`Índice pronóstico: ${completo ? '' : 'al menos '}${indice} de 20. Si es Wilson, <strong>indica trasplante</strong>.`]
        : completo ? [`Índice pronóstico: ${indice} de 20. Menos de 11: puede responder a fármacos, con vigilancia estrecha y repitiéndolo.`]
          : [`Índice pronóstico incompleto: faltan ${[inr == null && 'INR', leu == null && 'leucocitos', alb == null && 'albúmina'].filter(Boolean).join(', ')}.`];
      if (n >= 2) return { nivel: 'sugiere', c1, c2, indice, completo, titulo: 'Muy sugestivo de Wilson', color: C_ROJO, detalle: [...det, ...tx, 'Llamar hoy a un centro de trasplante. No esperar la ceruloplasmina.'] };
      if (n === 1) return { nivel: 'posible', c1, c2, indice, completo, titulo: 'Un dato a favor: seguir buscando', color: C_AMBAR, detalle: [...det, 'Pedir Coombs, haptoglobina, cobre en suero y orina, y lámpara de hendidura.', ...tx] };
      return { nivel: 'noApoya', c1, c2, indice, completo, titulo: 'Los datos no apuntan a Wilson', color: C_AZUL, detalle: [...det, 'No lo descarta: si es joven y no hay otra causa, estudiarlo igual.', 'Toda falla hepática aguda se comenta con un centro de trasplante.'] };
    },
    format: r => formatear(r, 'Los cocientes sirven en falla hepática aguda, no en consulta. El índice solo vale si es Wilson. Guía EASL.')
  },
  {
    key: 'depCobre',
    title: 'Wilson: dosis y meta de cobre',
    accent: '#3f6b52',
    subtitle: 'Adultos. Dosis total por día',
    incompleteMsg: 'Elige fármaco y fase, y escribe el peso.',
    fields: [
      { name: 'far', id: 'depCoF', label: 'Fármaco', type: 'select', options: ops([['', 'Elegir'], ['pen', 'Penicilamina'], ['tri', 'Trientina'], ['zn', 'Zinc']]), row: 'a' },
      { name: 'fase', id: 'depCoE', label: 'Fase', type: 'select', options: ops([['', 'Elegir'], ['ini', 'Inicio'], ['man', 'Mantenimiento']]), row: 'a' },
      { name: 'peso', id: 'depCoP', label: 'Peso (kg)', type: 'number', min: 0, step: 0.5 },
      { name: 'cu', id: 'depCoU', label: 'Cobre en orina de 24 horas, con tratamiento estable (µg)', type: 'number', min: 0, step: 1, required: false },
      { name: 'emb', id: 'depCoB', label: 'Está embarazada', type: 'checkbox' }
    ],
    compute: v => {
      const peso = num(v.peso), cu = num(v.cu);
      if (!v.far || !v.fase || peso == null) return null;
      if (peso < 30 || peso > 300) return revisa('Revisa el peso', 'La herramienta es para adultos, de 30 a 300 kg.');
      if (cu != null && (cu < 0 || cu > 20000)) return revisa('Revisa el cobre en orina', 'Va en µg en 24 horas. Si está en µmol, multiplica por 63.5.');
      const tope = x => Math.min(2000, a50(x));
      let dosis, d;
      if (v.far === 'zn') { dosis = [150, 150]; d = ['Zinc elemental: <strong>150 mg al día</strong>, 50 mg tres veces.', 'Media hora antes de comer.', ...(v.fase === 'ini' ? ['Solo de entrada si no hay enfermedad hepática con síntomas.'] : []), ...(peso < 50 ? ['En menores de edad de menos de 50 kg se usan 75 mg al día.'] : [])]; }
      else if (v.fase === 'man') { dosis = [tope(peso * 10), tope(peso * 15)]; d = [`<strong>${dosis[0]} a ${dosis[1]} mg al día</strong> (10 a 15 mg/kg), en ${v.far === 'pen' ? '2' : '2 o 3'} tomas y en ayuno.`]; }
      else if (v.far === 'pen') { dosis = [tope(peso * 15), tope(peso * 20)]; d = ['Empezar con <strong>125 a 250 mg al día</strong> y subir 250 mg cada 4 a 7 días.', `Llegar a <strong>1000 a 1500 mg al día</strong> en 2 a 4 tomas, en ayuno. Por peso (15 a 20 mg/kg): ${dosis[0]} a ${dosis[1]} mg. Nunca más de 2000.`]; }
      else { dosis = [tope(peso * 20), tope(peso * 20)]; d = [`Llegar a <strong>${dosis[0]} mg al día</strong> (20 mg/kg, máximo 2000) en 2 o 3 tomas, subiendo poco a poco.`, 'En ayuno. Seguir la ficha de la sal que se use.']; }
      if (v.far === 'pen') d.push('Agregar piridoxina, 25 a 50 mg al día.');
      if (v.far !== 'zn') d.push('Separarlo del hierro y del zinc.');
      if (v.emb) d.push(v.far === 'zn' ? 'Embarazo: seguir igual.' : '<strong>Embarazo: no suspender.</strong> Bajar la dosis con su especialista; la de arriba no aplica.');
      let cobre = null;
      if (cu != null) {
        const [lo, hi] = v.far === 'pen' ? [200, 500] : v.far === 'tri' ? [150, 500] : [20, 100];
        const pasado = v.far === 'zn' ? cu <= 20 : cu < 100;
        if (pasado) { cobre = 'pasado'; d.push(`Cobre de ${dec(cu)} µg: <strong>puede ir pasado de dosis</strong>. Buscar anemia, neutropenia o ferritina alta. También sale bajo si no toma el quelante.`); }
        else if (cu < lo) { cobre = 'bajo'; d.push(`Cobre de ${dec(cu)} µg: algo por debajo de la meta (${lo} a ${hi}). Preguntar si lo toma y repetir.`); }
        else if (v.far === 'zn' ? cu < hi : cu <= hi) { cobre = 'meta'; d.push(`Cobre de ${dec(cu)} µg: en meta.`); }
        else { cobre = 'alto'; d.push(v.fase === 'ini' && v.far !== 'zn' ? `Cobre de ${dec(cu)} µg: alto, y eso se espera en los primeros meses. Meta ya estable: ${lo} a ${hi}.` : `Cobre de ${dec(cu)} µg: <strong>por arriba de la meta</strong> (${v.far === 'zn' ? 'menos de 100' : lo + ' a ' + hi}). Lo primero es preguntar si lo toma, y en ayuno.`); }
      }
      return { nivel: 'dosis', dosis, cobre, titulo: { pen: 'Penicilamina', tri: 'Trientina', zn: 'Zinc' }[v.far] + (v.fase === 'ini' ? ': inicio' : ': mantenimiento'), color: cobre === 'alto' || cobre === 'pasado' ? C_AMBAR : C_AZUL, detalle: d };
    },
    format: r => formatear(r, 'Guías AASLD de 2022 y EASL. Con síntomas neurológicos, subir más despacio. Redondeado a 50 mg.')
  }
];
