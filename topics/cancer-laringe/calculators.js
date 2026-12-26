// topics/cancer-laringe/calculators.js - Ronquera, categoría T, vía aérea, orientación del tratamiento y problemas del estoma.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   larVoz: [4] [5]. larT: [2]. larVia: [13]. larRuta: [1] [2] [3] [24] [25] [28]. larEstoma: [15] [16] [17].
// Salvo la categoría T, son orientaciones propias, no escalas validadas.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));

export const calculators = [
  {
    key: 'larVoz',
    title: 'Ronquera: ¿cuándo ver la laringe?',
    accent: '#8a6a2e',
    subtitle: 'Plazo para la laringoscopia',
    fields: [
      { name: 'semanas', id: 'larVozSemanas', label: 'Semanas con ronquera', type: 'number', min: 0, max: 520, step: 1, placeholder: 'p. ej. 3' },
      { name: 'tabaco', id: 'larVozTabaco', label: 'Fuma o fumó, o bebe mucho alcohol', type: 'checkbox' },
      { name: 'alarma', id: 'larVozAlarma', label: 'Bulto en el cuello, dolor de oído o al tragar, sangre o pérdida de peso', type: 'checkbox' },
      { name: 'cirugia', id: 'larVozCirugia', label: 'Empezó tras intubación o cirugía de cuello o tórax', type: 'checkbox' },
      { name: 'estridor', id: 'larVozEstridor', label: 'Estridor, le falta el aire o no puede tragar saliva', type: 'checkbox' }
    ],
    compute: v => {
      const s = num(v.semanas);
      if (s == null || s < 0) return null;
      const no = 'Mientras tanto: sin antibiótico ni corticoide a ciegas.';
      if (v.estridor) return { titulo: 'Urgencias ahora', color: C_ROJO, detalle: ['Sentado, con oxígeno y sin sedantes.', 'Otorrinolaringología y anestesia juntas.', 'No mandarlo solo a otra unidad ni a tomografía.'] };
      if (v.alarma) return { titulo: 'Laringoscopia pronto: en 2 semanas o menos', color: C_ROJO, detalle: ['Hay un dato de alarma: no importa cuántas semanas lleve.', 'Palpar el cuello. Si hay un ganglio, punción con aguja, no cirugía.', no] };
      if (v.tabaco) return { titulo: 'Laringoscopia pronto: en 2 semanas o menos', color: C_AMBAR, detalle: ['El tabaco o el alcohol quitan el margen para esperar.', 'Ofrecer hoy tratamiento para dejar de fumar.', no] };
      if (v.cirugia) return { titulo: 'Laringoscopia pronto: buscar parálisis o lesión de la cuerda', color: C_AMBAR, detalle: ['Preguntar si tose al beber: puede estar aspirando.', no] };
      if (s >= 4) return { titulo: 'Laringoscopia ya: cumplió 4 semanas', color: C_AZUL, detalle: ['Aunque no fume ni tenga otros datos.', 'Si la cuerda no se mueve y no hay lesión: tomografía desde el cráneo hasta el tórax.', no] };
      const faltan = 4 - s;
      return { titulo: 'Puede esperar, con fecha', color: C_VERDE, detalle: [`Si sigue ronco en ${faltan <= 1 ? '1 semana' : Math.ceil(faltan) + ' semanas'}, laringoscopia.`, 'Agua, reposo relativo de la voz y evitar humo.', 'Volver antes si hay sangre, bulto, dolor o falta de aire.', no] };
    },
    format: r => formatear(r, 'El plazo de 4 semanas es de una guía. El de 2 semanas es práctico y propio, no una escala validada.')
  },
  {
    key: 'larT',
    title: 'Categoría T del tumor de laringe',
    accent: '#3d5a73',
    subtitle: 'De T1 a T4b',
    fields: [
      { name: 'piso', id: 'larTPiso', label: 'Dónde nace', type: 'select', options: ops([['', 'Selecciona'], ['supra', 'Supraglotis'], ['glotis', 'Glotis (cuerdas vocales)'], ['sub', 'Subglotis']]) },
      { name: 'ext', id: 'larTExt', label: 'Extensión en la superficie', type: 'select', options: ops([['', 'Selecciona'], ['uno', 'Un solo sitio o una cuerda'], ['dos', 'Las dos cuerdas (glotis)'], ['otro', 'Pasa a otro sitio o a otro piso']]) },
      { name: 'mov', id: 'larTMov', label: 'Movimiento de la cuerda', type: 'select', options: ops([['', 'Selecciona'], ['normal', 'Normal'], ['menos', 'Se mueve menos'], ['fija', 'Fija']]) },
      { name: 'interna', id: 'larTInterna', label: 'Invade la grasa vecina, detrás del cricoides o la cara interna del cartílago', type: 'checkbox' },
      { name: 'fuera', id: 'larTFuera', label: 'Atraviesa el cartílago tiroides o sale de la laringe', type: 'checkbox' },
      { name: 'muy', id: 'larTMuy', label: 'Llega a la columna o al mediastino, o rodea la carótida', type: 'checkbox' }
    ],
    compute: v => {
      const { piso, ext, mov } = v;
      if (!piso || !ext || !mov) return null;
      if (ext === 'dos' && piso !== 'glotis') return { titulo: 'Revisa la extensión', color: C_AMBAR, detalle: ['«Las dos cuerdas» solo aplica si el tumor nace en la glotis.', 'Si nació en otro piso y llegó a las cuerdas, elige «Pasa a otro sitio o a otro piso».'] };
      if (v.muy) return { titulo: 'T4b', color: C_ROJO, detalle: ['Muy avanzado: por lo general no se puede operar.', 'Comité de tumores y cuidados paliativos desde el inicio.'] };
      if (v.fuera) return { titulo: 'T4a', color: C_ROJO, detalle: ['Se prefiere la laringectomía total si la persona puede y quiere operarse.', 'Después, radioterapia, con o sin cisplatino.'] };
      if (mov === 'fija' || v.interna) return { titulo: 'T3', color: C_ROJO, detalle: [mov === 'fija' ? 'Una cuerda fija es T3, por pequeño que parezca el tumor.' : 'La invasión profunda lo hace T3 aunque la cuerda se mueva.', 'Si la laringe funciona, conservarla es razonable: supervivencia parecida.'] };
      if (ext === 'otro' || mov === 'menos') {
        const sub = piso === 'glotis' ? (mov === 'menos' ? 'T2b' : 'T2a') : 'T2';
        return { titulo: sub, color: C_AMBAR, detalle: [sub === 'T2b' ? 'La cuerda se mueve menos: se controla peor que T2a. Algunos centros suman quimioterapia a la radioterapia.' : 'Sin ganglios se busca curar con un solo tratamiento.', piso === 'supra' ? 'Tratar también el cuello, niveles II y III de los dos lados.' : 'La decisión sobre el cuello es del comité.'] };
      }
      if (piso === 'glotis') return ext === 'dos'
        ? { titulo: 'T1b', color: C_VERDE, detalle: ['Láser por la boca o radioterapia.', 'Control local a 5 años de 85 a 89 %.', 'No se trata el cuello.'] }
        : { titulo: 'T1a', color: C_VERDE, detalle: ['Láser por la boca o radioterapia.', 'Control local a 5 años de 90 a 93 %.', 'No se trata el cuello.'] };
      return { titulo: 'T1', color: C_VERDE, detalle: ['Se busca curar con un solo tratamiento.', piso === 'supra' ? 'Tratar también el cuello: cerca de 15 % tiene ganglios ocultos.' : 'Es muy raro encontrarlo tan temprano en la subglotis: confirmar la extensión.'] };
    },
    format: r => formatear(r, 'Resumen de la clasificación TNM. T2a y T2b se usan en algunos centros. La categoría final la fija el comité con la imagen y la biopsia.')
  },
  {
    key: 'larVia',
    title: 'Vía aérea amenazada por un tumor',
    accent: '#a83232',
    subtitle: 'Inmediato, planear hoy o vigilar',
    fields: [
      { name: 'estridor', id: 'larViaEstridor', label: 'Estridor en reposo', type: 'checkbox' },
      { name: 'acostado', id: 'larViaAcostado', label: 'No tolera acostarse o usa músculos accesorios', type: 'checkbox' },
      { name: 'oxigeno', id: 'larViaOxigeno', label: 'Desaturación, somnolencia o confusión', type: 'checkbox' },
      { name: 'sangre', id: 'larViaSangre', label: 'El tumor sangra y puede aspirar', type: 'checkbox' },
      { name: 'menores', id: 'larViaMenores', label: 'Signos menores: voz que empeora, babeo, atragantamiento, abre poco la boca, disnea de esfuerzo', type: 'select', options: ops([['', 'Selecciona'], ['0', 'Ninguno'], ['1', 'Uno, estable'], ['2', 'Dos o más, o uno que avanza']]) },
      { name: 'contexto', id: 'larViaContexto', label: 'Empeora en días, cuello radiado con edema o cuerda fija con tumor grande', type: 'checkbox' },
      { name: 'tiroides', id: 'larViaTiroides', label: 'Es una masa de tiroides o del cuello que desvía la tráquea', type: 'checkbox' }
    ],
    compute: v => {
      const mayor = v.estridor || v.acostado || v.oxigeno || v.sangre;
      if (!mayor && (v.menores === '' || v.menores == null)) return null;
      if (mayor) {
        const d = ['Sentado, oxígeno, sin sedantes. Cirujano y anestesia juntos, en quirófano.'];
        d.push(v.tiroides ? 'Con la tráquea desviada: intubación despierto con fibroscopio como primera opción, por manos expertas.' : 'Traqueostomía despierto, con anestesia local.');
        d.push('No repetir intentos de intubación. No acostarlo para una tomografía.');
        d.push('Si se cierra por completo y no hay otra forma: cricotirotomía para salvar la vida.');
        if (v.sangre) d.push('Si el cuello fue radiado, pensar en la carótida.');
        return { titulo: 'Vía aérea definitiva ahora', color: C_ROJO, detalle: d };
      }
      if (v.menores === '2' || v.contexto) return { titulo: 'Planear hoy la vía aérea', color: C_AMBAR, detalle: ['Hospitalizar y ver la laringe hoy.', v.tiroides ? 'Imagen del cuello y plan de intubación con fibroscopio. No hacer traqueostomía preventiva de rutina.' : 'Traqueostomía programada, o reducir el tumor si hay experiencia.', 'Hacerlo en calma tiene menos complicaciones que esperar al estridor.'] };
      return { titulo: 'Sin amenaza inmediata', color: C_VERDE, detalle: ['Laringoscopia en estos días y no dejar pasar la fecha del comité.', 'Explicar cuándo volver: ruido al respirar, dormir sentado, babeo o sangre.', 'Repetir esta valoración en cada visita y durante la radioterapia.'] };
    },
    format: r => formatear(r, 'Basada en la guía brasileña de 2026. No es una escala validada: ante la duda, tratar como el nivel más grave.')
  },
  {
    key: 'larRuta',
    title: 'Cáncer de laringe: orientación del tratamiento',
    accent: '#7a3b2e',
    subtitle: 'Para preparar la conversación con el comité',
    fields: [
      { name: 'etapa', id: 'larRutaEtapa', label: 'Situación', type: 'select', options: ops([['', 'Selecciona'], ['t12', 'T1 o T2'], ['t3', 'T3'], ['t4a', 'T4a'], ['t4b', 'T4b, no operable'], ['recae', 'Recaída en la laringe tras radioterapia'], ['meta', 'Metástasis']]) },
      { name: 'piso', id: 'larRutaPiso', label: 'Dónde nació', type: 'select', options: ops([['', 'Selecciona'], ['glotis', 'Glotis'], ['supra', 'Supraglotis'], ['sub', 'Subglotis']]) },
      { name: 'ganglios', id: 'larRutaGanglios', label: 'Hay ganglios con tumor', type: 'checkbox' },
      { name: 'funcion', id: 'larRutaFuncion', label: 'La laringe ya no funciona: aspira o necesita traqueostomía', type: 'checkbox' },
      { name: 'cis', id: 'larRutaCis', label: 'No puede recibir cisplatino: riñón, oído, neuropatía o estado general', type: 'checkbox' },
      { name: 'edad', id: 'larRutaEdad', label: 'Tiene más de 70 años', type: 'checkbox' },
      { name: 'cps', id: 'larRutaCps', label: 'PD-L1 (CPS)', type: 'select', options: ops([['', 'Sin dato'], ['neg', 'Menor de 1'], ['pos', 'De 1 a 19'], ['alto', '20 o más']]) }
    ],
    compute: v => {
      const e = v.etapa, p = v.piso;
      if (!e || !p) return null;
      const sist = v.cis ? 'No apto para cisplatino: radioterapia con cetuximab, o carboplatino con fluorouracilo, o radioterapia sola.' : 'Radioterapia con cisplatino 100 mg/m² los días 1, 22 y 43.';
      const edad = 'Después de los 70 años, sumar quimioterapia no mostró beneficio claro: decidir por estado general.';
      const inmuno = v.cps === 'pos' || v.cps === 'alto' ? 'Si se va a operar: comentar pembrolizumab antes y después de la cirugía.' : v.cps === 'neg' ? 'CPS menor de 1: no hay indicación de pembrolizumab alrededor de la cirugía.' : 'Pedir el CPS antes de operar: puede haber opción de pembrolizumab.';
      const d = [];
      if (e === 'meta' || e === 't4b') {
        if (e === 't4b') { d.push(sist + ' Es el tratamiento si el estado general lo permite.'); if (v.edad) d.push(edad); }
        else {
          if (v.cps === 'alto') d.push('Pembrolizumab solo es buena opción; con quimioterapia si hay mucho tumor o síntomas.');
          else if (v.cps === 'pos') d.push('Pembrolizumab, solo o con platino y fluorouracilo según la carga de tumor.');
          else if (v.cps === 'neg') d.push('Platino, fluorouracilo y cetuximab, o pembrolizumab con quimioterapia si está aprobado donde se atiende.');
          else d.push('Pedir el CPS: decide si el primer tratamiento lleva pembrolizumab.');
          if (v.cis) d.push('El platino puede ser carboplatino.');
        }
        d.push('Cuidados paliativos desde el inicio y plan para la vía aérea y el sangrado.');
        if (v.funcion) d.push('Aspira o está obstruido: resolver vía aérea y nutrición primero.');
        return { titulo: e === 'meta' ? 'Tratamiento sistémico' : 'Sin cirugía: tratamiento combinado', color: C_ROJO, detalle: d };
      }
      if (e === 'recae') {
        d.push('Laringectomía total de rescate en la mayoría. Cirugía parcial o láser solo en casos elegidos.');
        d.push('Descartar metástasis antes de operar.');
        d.push('Fístula en cerca de 29 %: corregir albúmina y TSH, y planear un colgajo.');
        return { titulo: 'Cirugía de rescate si se puede quitar', color: C_ROJO, detalle: d };
      }
      if (e === 't12' && !v.ganglios) {
        d.push(v.funcion ? 'Raro en un tumor temprano: revisar la etapa y buscar otra causa.' : 'Láser por la boca o radioterapia. Evitar sumar las dos.');
        d.push(p === 'supra' ? 'Tratar el cuello, niveles II y III de los dos lados.' : p === 'glotis' ? 'No se trata el cuello: cerca de 6 % tiene ganglios ocultos.' : 'Hay pocos datos en subglotis: suele preferirse la radioterapia, con decisión del comité.');
        return { titulo: 'Temprano: un solo tratamiento', color: C_VERDE, detalle: d };
      }
      if (e === 't4a' || v.funcion) {
        d.push(e === 't4a' ? 'En T4 la supervivencia fue mejor con laringectomía total.' : 'Una laringe que ya no protege la vía aérea no se beneficia de conservarse.');
        d.push('Con vaciamiento del cuello. Después, radioterapia antes de 6 semanas.');
        d.push('Margen positivo o ganglio roto: ' + (v.cis ? 'no es apto para cisplatino, el comité elige la alternativa.' : 'radioterapia con cisplatino.'));
        d.push(inmuno);
        d.push('Si no acepta la cirugía, hay alternativa: ' + (v.cis ? 'radioterapia, sola o con otro fármaco.' : 'quimiorradioterapia, dicho con franqueza.'));
        if (v.edad) d.push(edad);
        return { titulo: 'Se inclina a laringectomía total', color: C_ROJO, detalle: d };
      }
      d.push(sist);
      if (v.edad) d.push(edad);
      if (!v.cis) d.push('Inducción con docetaxel, cisplatino y fluorouracilo seguida de radioterapia: otra forma de conservar.');
      d.push(e === 't3' ? 'La laringectomía total es igual de válida: supervivencia parecida en T3.' : 'Un tumor pequeño con ganglios también puede operarse por la boca con vaciamiento.');
      if (v.ganglios) d.push('PET a los 3 meses: si es negativo, se evita operar el cuello.');
      return { titulo: 'Conservar la laringe es razonable', color: C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'Orientación propia, no una escala validada. La decisión es del comité y de la persona, después de hablar de voz, deglución y estoma.')
  },
  {
    key: 'larEstoma',
    title: 'Problema con el estoma del cuello',
    accent: '#2f6673',
    subtitle: 'Primeros pasos al lado de la cama',
    fields: [
      { name: 'tipo', id: 'larEstomaTipo', label: 'Qué cirugía tiene', type: 'select', options: ops([['', 'Selecciona'], ['total', 'Laringectomía total'], ['traqueo', 'Traqueostomía, con laringe'], ['nose', 'No se sabe']]) },
      { name: 'problema', id: 'larEstomaProblema', label: 'Qué pasa', type: 'select', options: ops([['', 'Selecciona'], ['aire', 'Le falta el aire'], ['sangre', 'Sangra'], ['salio', 'Se salió la cánula'], ['fuga', 'Tose al beber, con prótesis de voz'], ['perdida', 'No aparece la prótesis de voz']]) },
      { name: 'reciente', id: 'larEstomaReciente', label: 'Lo operaron hace menos de 7 días', type: 'checkbox' },
      { name: 'radio', id: 'larEstomaRadio', label: 'Recibió radioterapia en el cuello', type: 'checkbox' }
    ],
    compute: v => {
      const { tipo: t, problema: p } = v;
      if (!t || !p) return null;
      const d = [];
      if ((p === 'fuga' || p === 'perdida') && t === 'traqueo') return { titulo: 'Revisa el tipo de cirugía', color: C_AMBAR, detalle: ['La prótesis entre tráquea y esófago se usa tras una laringectomía total.', 'Con traqueostomía, toser al beber es aspiración: suspender la vía oral y valorar la deglución.'] };
      const ox = t === 'total' ? 'Oxígeno en el estoma. No intubar por la boca: no hay paso.' : t === 'traqueo' ? 'Oxígeno en la cara y en el estoma.' : 'No se sabe: oxígeno en la cara y en el estoma, y averiguar ya si tiene laringe.';
      if (p === 'aire') {
        d.push(ox);
        d.push('Retirar válvula, filtro y cánula interna. Aspirar con solución salina.');
        d.push('Si la sonda no pasa: desinflar el globo. Si no mejora, sacar la cánula.');
        d.push('Si no respira: ventilar con mascarilla pediátrica sobre el estoma, o tubo pequeño por él.');
        if (t !== 'total') d.push(t === 'traqueo' ? 'Si falla y la vía alta está libre: ventilar por la cara tapando el estoma, o intubar por la boca.' : 'La vía por la boca solo sirve si se confirma que conserva la laringe.');
        if (v.reciente) d.push('Menos de 7 días: el trayecto puede cerrarse. Llamar al cirujano antes de recambiar.');
        return { titulo: 'Obstrucción por moco hasta demostrar lo contrario', color: C_ROJO, detalle: d };
      }
      if (p === 'sangre') {
        d.push('Es urgente aunque sea poco o ya haya parado.');
        d.push(ox);
        d.push(v.radio ? 'Cuello radiado: puede ser la carótida. Comprimir y llamar a radiología intervencionista y cirugía.' : 'Pensar en una arteria erosionada por la cánula: cirugía y angiotomografía si está estable.');
        d.push('Si hay cánula con globo, inflarlo para proteger el pulmón. No quitar coágulos en la cama.');
        return { titulo: 'Sangrado: aviso de algo grave', color: C_ROJO, detalle: d };
      }
      if (p === 'salio') {
        d.push(ox);
        d.push(v.reciente ? 'Menos de 7 días: no meterla a ciegas, puede quedar fuera de la tráquea. Cirujano ahora.' : 'Trayecto maduro: colocar otra igual o un número menor, con guía, y comprobar con capnografía.');
        if (t !== 'total') d.push(t === 'traqueo' ? 'Si no entra y no respira: tapar el estoma y ventilar por la cara.' : 'Si no entra: no tapar el estoma hasta saber si tiene laringe.');
        else d.push('Si respira bien por el estoma, hay tiempo para hacerlo con calma.');
        return { titulo: 'Mantener abierto el paso del aire', color: v.reciente || t === 'nose' ? C_ROJO : C_AMBAR, detalle: d };
      }
      if (p === 'perdida') {
        d.push('Puede estar en el bronquio: radiografía, y broncoscopia si hay tos o disnea aunque la placa sea normal.');
        d.push('Pasar una sonda por el trayecto para que no se cierre ni pase saliva.');
        d.push('Nada por la boca hasta resolverlo.');
        if (t === 'nose') d.push('Si usaba esta prótesis, casi seguro tiene laringectomía total: respira solo por el cuello.');
        return { titulo: 'Buscarla hoy', color: C_ROJO, detalle: d };
      }
      d.push('Dar agua con color y mirar: si sale por el centro, la válvula falló y se cambia.');
      d.push('Si sale por el borde, el trayecto está ancho: lo resuelve otorrinolaringología.');
      d.push('Mientras tanto, líquidos espesos o tapón de la prótesis. Fiebre o disnea: buscar neumonía.');
      if (v.radio) d.push('Radioterapia previa: la fuga por el borde es más frecuente.');
      if (t === 'nose') d.push('Si usa esta prótesis, casi seguro tiene laringectomía total: respira solo por el cuello.');
      return { titulo: 'Fuga de la prótesis: cambio en estos días', color: C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'Orientación propia, no una escala validada. Pedir ayuda al empezar, no al terminar los pasos.')
  }
];

export default { calculators };
