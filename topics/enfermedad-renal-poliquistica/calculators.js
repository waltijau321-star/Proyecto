// topics/enfermedad-renal-poliquistica/calculators.js - Ecografía, volumen, Mayo, PROPKD, tolvaptán, aneurisma y quiste infectado.
// Todas salen de la guía KDIGO 2025 ([1] de bibliografia[]). pqTolva usa además [2] y pqAneu [3].
//   pqEco: figuras 3 y 4. pqVol: ecuación del elipsoide (S78). pqMayo: figura 8, punto de partida de 150 mL/m al nacer.
//   pqPropkd: S117. pqTolva: figura 25 y tabla 9. pqAneu: recomendación 6.1.2 y puntos 6.1.6 a 6.1.11. pqQuiste: figuras 16 y 33.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const miles = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const calculators = [
  {
    key: 'pqEco',
    title: 'Ecografía en el familiar en riesgo',
    accent: '#3b6a7d',
    subtitle: 'Conteo de quistes según la edad',
    fields: [
      { name: 'familia', id: 'pqEcoFamilia', label: 'Padre, madre, hermano o hijo afectado', type: 'select', options: ops([['', 'Selecciona'], ['si', 'Sí'], ['no', 'No o no se sabe']]) },
      { name: 'edad', id: 'pqEcoEdad', label: 'Edad (años)', type: 'number', min: 0, max: 110, step: 1, placeholder: 'p. ej. 34' },
      { name: 'derecho', id: 'pqEcoDerecho', label: 'Quistes, riñón derecho', type: 'number', min: 0, max: 200, step: 1, placeholder: 'p. ej. 2', row: 'q' },
      { name: 'izquierdo', id: 'pqEcoIzquierdo', label: 'Quistes, riñón izquierdo', type: 'number', min: 0, max: 200, step: 1, placeholder: 'p. ej. 1', row: 'q' },
      { name: 'donador', id: 'pqEcoDonador', label: 'Quiere donar un riñón', type: 'checkbox' }
    ],
    compute: v => {
      const e = num(v.edad), d = num(v.derecho), i = num(v.izquierdo);
      if (!v.familia || e == null || d == null || i == null || e < 0 || d < 0 || i < 0) return null;
      if (v.familia === 'no') return { titulo: 'Estos conteos no aplican', color: C_AMBAR, detalle: ['Solo valen si hay un familiar afectado.', 'Riñones grandes con muchos quistes en los dos lados y quistes en el hígado la hacen probable.', 'Ayuda la ecografía de los padres y, si hay duda, la prueba genética.'] };
      const t = d + i, donar = 'Como quiere donar: resonancia y prueba genética antes de aceptarlo.';
      if (e < 15) return t > 0
        ? { titulo: 'Muy sospechosa', color: C_ROJO, detalle: ['Antes de los 15 años, un solo quiste con familiar afectado ya es muy sospechoso.', 'Referir a nefrología pediátrica.'] }
        : { titulo: 'No la descarta', color: C_AMBAR, detalle: ['Una ecografía sin quistes en un niño no descarta la enfermedad.', 'Medir la presión cada año y volver a hablarlo más adelante.'] };
      const pares = Math.min(d, i);
      const confirma = e < 40 ? t >= 3 : e < 60 ? pares >= 2 : pares >= 4;
      if (confirma) return { titulo: 'Confirma la enfermedad', color: C_ROJO, detalle: [e < 40 ? 'De 15 a 39 años bastan 3 quistes en total.' : e < 60 ? 'De 40 a 59 años: 2 o más en cada riñón.' : 'Desde los 60 años: 4 o más en cada riñón.', 'Sigue: presión en casa, creatinina, volumen renal y pregunta por aneurismas.', ...(v.donador ? ['No puede donar.'] : [])] };
      const duda = { titulo: 'Dudosa', color: C_AMBAR, detalle: ['No alcanza para confirmar ni para descartar.', e >= 16 && e <= 40 ? 'Resonancia: 10 quistes o más confirman; menos de 5 descartan.' : 'Resonancia o tomografía, y prueba genética si persiste la duda.', ...(v.donador ? [donar] : [])] };
      if (e >= 60) return { ...duda, titulo: 'No cumple el criterio', detalle: ['Desde los 60 años los quistes simples son comunes y no hay un número validado para descartar.', 'Ver el tamaño del riñón y el hígado. Resonancia o genética si hay duda.'].concat(v.donador ? [donar] : []) };
      if (e < 30 && t === 0) return { titulo: 'Poco probable, no descartada', color: C_AMBAR, detalle: ['Antes de los 30 años, sin quistes, acierta 91 % (84 % si el gen es PKD2).', 'Si necesita certeza: resonancia o la variante genética de la familia.', ...(v.donador ? [donar] : [])] };
      if (e < 40 ? t === 0 : t < 2) return { titulo: 'Descartada', color: C_VERDE, detalle: [e < 40 ? 'De 30 a 39 años, ningún quiste.' : 'De 40 a 59 años, menos de 2 quistes en total.', 'Acierta 98 % o más.', ...(v.donador ? [donar] : [])] };
      return duda;
    },
    format: r => formatear(r, 'Criterios de la guía KDIGO 2025. Solo con antecedente familiar.')
  },
  {
    key: 'pqVol',
    title: 'Volumen renal por elipsoide',
    accent: '#3b6a7d',
    subtitle: 'A partir de las medidas de la imagen',
    fields: [
      { name: 'dl', id: 'pqVolDl', label: 'Derecho: largo (cm)', type: 'number', min: 5, max: 45, step: 0.1, placeholder: 'p. ej. 18', row: 'a' },
      { name: 'da', id: 'pqVolDa', label: 'Derecho: ancho (cm)', type: 'number', min: 2, max: 30, step: 0.1, placeholder: 'p. ej. 9', row: 'a' },
      { name: 'dp', id: 'pqVolDp', label: 'Derecho: profundidad (cm)', type: 'number', min: 2, max: 30, step: 0.1, placeholder: 'p. ej. 8' },
      { name: 'il', id: 'pqVolIl', label: 'Izquierdo: largo (cm)', type: 'number', min: 5, max: 45, step: 0.1, placeholder: 'p. ej. 19', row: 'b' },
      { name: 'ia', id: 'pqVolIa', label: 'Izquierdo: ancho (cm)', type: 'number', min: 2, max: 30, step: 0.1, placeholder: 'p. ej. 9', row: 'b' },
      { name: 'ip', id: 'pqVolIp', label: 'Izquierdo: profundidad (cm)', type: 'number', min: 2, max: 30, step: 0.1, placeholder: 'p. ej. 8' }
    ],
    compute: v => {
      const m = ['dl', 'da', 'dp', 'il', 'ia', 'ip'].map(k => num(v[k]));
      if (m.some(x => x == null || x <= 0)) return null;
      const der = Math.PI / 6 * m[0] * m[1] * m[2], izq = Math.PI / 6 * m[3] * m[4] * m[5], total = der + izq;
      const raro = m.some(x => x > 45);
      if (raro) return { titulo: 'Revisa las medidas', color: C_AMBAR, detalle: ['Una pasa de 45 cm. Van en centímetros, no en milímetros.'] };
      return { total, titulo: `Volumen total: ${miles(total)} mL`, color: C_AZUL, detalle: [`Derecho: ${miles(der)} mL. Izquierdo: ${miles(izq)} mL.`, 'Lleva este número a la clasificación de Mayo.'] };
    },
    format: r => formatear(r, 'π/6 × largo × ancho × profundidad. Es menos exacto que medir por segmentación. Con ecografía subestima cerca de 11 %.')
  },
  {
    key: 'pqMayo',
    title: 'Clasificación de Mayo',
    accent: '#8a6a2e',
    subtitle: 'Qué tan rápido crece el riñón',
    fields: [
      { name: 'vol', id: 'pqMayoVol', label: 'Volumen renal total, los dos riñones (mL)', type: 'number', min: 100, max: 20000, step: 1, placeholder: 'p. ej. 1500' },
      { name: 'talla', id: 'pqMayoTalla', label: 'Talla (cm)', type: 'number', min: 120, max: 220, step: 1, placeholder: 'p. ej. 170', row: 'a' },
      { name: 'edad', id: 'pqMayoEdad', label: 'Edad (años)', type: 'number', min: 15, max: 80, step: 1, placeholder: 'p. ej. 38', row: 'a' },
      { name: 'atipica', id: 'pqMayoAtipica', label: 'De un solo lado, muy asimétrica, con riñón atrófico o gen distinto de PKD1 y PKD2', type: 'checkbox' }
    ],
    compute: v => {
      const vol = num(v.vol), talla = num(v.talla), edad = num(v.edad);
      if (vol == null || talla == null || edad == null || vol <= 0 || talla <= 0 || edad <= 0) return null;
      if (talla < 100) return { titulo: 'Revisa la talla', color: C_AMBAR, detalle: ['Va en centímetros, por ejemplo 170.'] };
      if (v.atipica) return { titulo: 'No aplica', color: C_AMBAR, detalle: ['En enfermedad atípica o de otros genes, el volumen no predice la función.', 'Usar la pendiente del filtrado y nefrología.'] };
      if (edad < 15 || edad > 80) return { titulo: 'Fuera del rango de edad', color: C_AMBAR, detalle: ['La clasificación se hizo de 15 a 80 años.'] };
      const ht = vol / (talla / 100);
      const tasa = (Math.pow(ht / 150, 1 / edad) - 1) * 100;
      const k = tasa < 1.5 ? 0 : tasa < 3 ? 1 : tasa < 4.5 ? 2 : tasa <= 6 ? 3 : 4;
      const clase = ['1A', '1B', '1C', '1D', '1E'][k], riesgo = ['2.4', '11', '37.8', '47.1', '66.9'][k];
      const cerca = Math.abs(tasa - 3) < 0.25;
      return {
        ht, tasa, clase, titulo: `Clase ${clase}`, color: k < 1 ? C_VERDE : k < 2 ? C_AZUL : k < 3 ? C_AMBAR : C_ROJO,
        detalle: [
          `Volumen ajustado: ${miles(ht)} mL/m. Crecimiento estimado: ${tasa.toFixed(1)} % al año.`,
          `Falla renal a 10 años en el estudio original: ${riesgo} %.`,
          k >= 2 ? 'Riesgo de avance rápido: nefrología y valorar tolvaptán.' : 'Avance lento: presión, hábitos y seguimiento.',
          ...(cerca ? ['Está en el límite entre 1B y 1C: mirar también la pendiente del filtrado, la familia y el PROPKD.'] : [])
        ]
      };
    },
    format: r => formatear(r, 'Supone 150 mL/m al nacer. Idealmente con resonancia o tomografía. Solo para enfermedad típica.')
  },
  {
    key: 'pqPropkd',
    title: 'Puntaje PROPKD',
    accent: '#8a6a2e',
    subtitle: 'Riesgo de falla renal con genética',
    fields: [
      { name: 'sexo', id: 'pqPropkdSexo', label: 'Sexo', type: 'select', options: ops([['', 'Selecciona'], ['h', 'Hombre'], ['m', 'Mujer']]) },
      { name: 'gen', id: 'pqPropkdGen', label: 'Variante', type: 'select', options: ops([['', 'Selecciona'], ['pkd2', 'PKD2'], ['nt', 'PKD1 no truncante'], ['t', 'PKD1 truncante']]) },
      { name: 'hta', id: 'pqPropkdHta', label: 'Hipertensión antes de los 35 años', type: 'checkbox' },
      { name: 'uro', id: 'pqPropkdUro', label: 'Primer evento urológico antes de los 35 años', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.sexo || !v.gen) return null;
      const p = (v.sexo === 'h' ? 1 : 0) + (v.hta ? 2 : 0) + (v.uro ? 2 : 0) + ({ pkd2: 0, nt: 2, t: 4 })[v.gen];
      const alto = p > 6, bajo = p <= 3;
      return { puntos: p, titulo: `${p} de 9: riesgo ${alto ? 'alto' : bajo ? 'bajo' : 'intermedio'}`, color: alto ? C_ROJO : bajo ? C_VERDE : C_AMBAR, detalle: [alto ? 'Apoya un avance rápido.' : bajo ? 'Avance rápido poco probable.' : 'No decide solo: usar la clase de Mayo y la pendiente del filtrado.', 'Evento urológico: orina roja, dolor del flanco o quiste infectado.'] };
    },
    format: r => formatear(r, 'Bajo 0 a 3, intermedio 4 a 6, alto 7 a 9. Necesita la prueba genética. Se usa cuando el volumen o la pendiente no aclaran.')
  },
  {
    key: 'pqTolva',
    title: '¿Candidato a tolvaptán?',
    accent: '#4a5a8a',
    subtitle: 'A quién referir para valorarlo',
    fields: [
      { name: 'edad', id: 'pqTolvaEdad', label: 'Edad (años)', type: 'number', min: 15, max: 100, step: 1, placeholder: 'p. ej. 38', row: 'a' },
      { name: 'tfg', id: 'pqTolvaTfg', label: 'Filtrado (mL/min/1.73 m²)', type: 'number', min: 2, max: 150, step: 1, placeholder: 'p. ej. 62', row: 'a' },
      { name: 'mayo', id: 'pqTolvaMayo', label: 'Clase de Mayo', type: 'select', options: ops([['', 'Selecciona'], ['ab', '1A o 1B'], ['c', '1C'], ['de', '1D o 1E'], ['nd', 'No se tiene o es atípica']]) },
      { name: 'caida', id: 'pqTolvaCaida', label: 'El filtrado baja 3 o más por año, sin otra causa', type: 'checkbox' },
      { name: 'abs', id: 'pqTolvaAbs', label: 'Embarazo, plan de embarazo o lactancia; no siente sed o no puede beber; sodio alto; obstrucción urinaria; riesgo de deshidratación', type: 'checkbox' },
      { name: 'higado', id: 'pqTolvaHigado', label: 'Enfermedad del hígado que no sea por quistes', type: 'checkbox' },
      { name: 'fuerte', id: 'pqTolvaFuerte', label: 'Toma claritromicina, ketoconazol, itraconazol o ritonavir', type: 'checkbox' },
      { name: 'rel', id: 'pqTolvaRel', label: 'Gota, incontinencia, o toma diltiazem, verapamilo, fluconazol, eritromicina o amiodarona', type: 'checkbox' }
    ],
    compute: v => {
      const e = num(v.edad), f = num(v.tfg);
      if (e == null || f == null || !v.mayo) return null;
      const mx = 'A junio de 2026 no estaba disponible en México: confirmar antes de ofrecerlo.';
      if (e < 18) return { titulo: 'No aplica a menores de 18 años', color: C_AMBAR, detalle: ['La recomendación es para adultos.', 'Seguimiento por nefrología pediátrica.'] };
      const rapido = v.mayo === 'c' || v.mayo === 'de' || !!v.caida;
      if (v.abs || v.higado || v.fuerte) return { titulo: 'Contraindicado por ahora', color: C_ROJO, detalle: [...(v.abs ? ['Resolver primero el embarazo, la sed, el sodio, la obstrucción o el riesgo de deshidratación.'] : []), ...(v.higado ? ['Daño hepático previo: no iniciar. Los quistes del hígado no cuentan.'] : []), ...(v.fuerte ? ['Ese fármaco eleva mucho sus niveles: cambiarlo antes.'] : []), 'Seguir con presión, sal y agua según el filtrado.'] };
      if (f < 25) return { titulo: 'No iniciar con filtrado menor de 25', color: C_AMBAR, detalle: ['Si ya lo tomaba, puede continuar.', 'Es momento de preparar trasplante o diálisis.'] };
      if (!rapido) return v.mayo === 'nd'
        ? { titulo: 'Falta saber si avanza rápido', color: C_AZUL, detalle: ['Pedir volumen renal o trazar el filtrado de 3 a 5 años.', 'Un PROPKD mayor de 6 también ayuda.'] }
        : { titulo: 'No indicado hoy', color: C_VERDE, detalle: ['El avance esperado es lento.', 'Presión, poca sal y repetir la valoración con los años.'] };
      return { titulo: e > 55 ? 'Decidir caso por caso' : 'Cumple para valorarlo', color: e > 55 ? C_AMBAR : C_AZUL, detalle: [e > 55 ? 'Después de los 55 años el beneficio es menos claro.' : 'Filtrado de 25 o más y riesgo de avance rápido.', ...(v.mayo === 'ab' ? ['La clase de Mayo es lenta, pero el filtrado cae: buscar antes otra causa de la caída.'] : []), ...(v.mayo === 'c' ? ['En 1C pesa también la familia, el PROPKD y la pendiente.'] : []), ...(v.rel ? ['Hay una precaución: vigilar ácido úrico o bajar la dosis según el fármaco.'] : []), 'Enzimas hepáticas antes, cada mes por 18 meses y luego cada 3 meses.', mx] };
    },
    format: r => formatear(r, 'Figura 25 y tabla 9 de la guía KDIGO 2025. Lo indica nefrología.')
  },
  {
    key: 'pqAneu',
    title: '¿Buscar aneurisma cerebral?',
    accent: '#6a3f73',
    subtitle: 'En enfermedad ya confirmada',
    fields: [
      { name: 'edad', id: 'pqAneuEdad', label: 'Edad (años)', type: 'number', min: 0, max: 110, step: 1, placeholder: 'p. ej. 36' },
      { name: 'trueno', id: 'pqAneuTrueno', label: 'Cefalea súbita, máxima en menos de un minuto', type: 'checkbox' },
      { name: 'previa', id: 'pqAneuPrevia', label: 'Ya tuvo una hemorragia subaracnoidea', type: 'checkbox' },
      { name: 'familia', id: 'pqAneuFamilia', label: 'Familiar con aneurisma, hemorragia subaracnoidea o muerte súbita sin explicar', type: 'checkbox' },
      { name: 'otra', id: 'pqAneuOtra', label: 'No conoce su historia familiar, es el primer caso, o lo valoran para trasplante o cirugía mayor', type: 'checkbox' },
      { name: 'embarazo', id: 'pqAneuEmbarazo', label: 'Planea un embarazo', type: 'checkbox' },
      { name: 'limite', id: 'pqAneuLimite', label: 'No podría recibir tratamiento o su expectativa de vida es corta', type: 'checkbox' },
      { name: 'negativo', id: 'pqAneuNegativo', label: 'Ya tiene un estudio negativo', type: 'checkbox' }
    ],
    compute: v => {
      const e = num(v.edad);
      if (e == null || e < 0) return null;
      if (v.trueno) return { titulo: 'Urgencias ahora', color: C_ROJO, detalle: ['Posible hemorragia subaracnoidea, aunque el dolor ya haya cedido.', 'Tomografía de cráneo sin contraste de inmediato.', 'Esto ya no es tamizaje.'] };
      const base = 'Con o sin estudio: no fumar, controlar la presión y conocer la cefalea en trueno.';
      if (e < 18) return { titulo: 'No de rutina antes de los 18 años', color: C_VERDE, detalle: ['La ruptura es rarísima en niños.', 'Se individualiza si un familiar la tuvo muy joven.', base] };
      if (v.limite) return { titulo: 'No buscar', color: C_VERDE, detalle: ['Solo se busca si el hallazgo cambiaría la conducta.', base] };
      if (v.previa || v.familia) return v.negativo
        ? { titulo: 'Repetir cada 5 a 10 años', color: C_AZUL, detalle: ['Según edad y factores de riesgo.', base] }
        : { titulo: 'Se recomienda buscarlo', color: '#6a3f73', detalle: ['Angiorresonancia de tiempo de vuelo, sin gadolinio.', 'Antes, explicar qué pasaría si aparece un aneurisma.', ...(v.embarazo ? ['Hacerlo antes de buscar el embarazo.'] : []), base] };
      if (v.otra) return { titulo: 'Comentarlo y decidir juntos', color: C_AMBAR, detalle: ['No se puede estimar bien su riesgo, o viene un procedimiento mayor.', ...(v.embarazo ? ['Decidirlo antes del embarazo.'] : []), base] };
      return { titulo: 'No es rutina', color: C_VERDE, detalle: ['Informar el riesgo: cerca de 13 % tiene un aneurisma, y la mayoría nunca se rompe.', 'Si lo pide después de estar bien informado, se puede hacer.', base] };
    },
    format: r => formatear(r, 'Guía KDIGO 2025. El comentario canadiense de 2026 propone ofrecer esta conversación a todos los candidatos a tratamiento.')
  },
  {
    key: 'pqQuiste',
    title: 'Fiebre y dolor: ¿quiste infectado?',
    accent: '#b0562a',
    subtitle: 'En riñón o hígado',
    fields: [
      { name: 'sitio', id: 'pqQuisteSitio', label: 'Dónde duele', type: 'select', options: ops([['', 'Selecciona'], ['rinon', 'Flanco o riñón'], ['higado', 'Zona del hígado']]) },
      { name: 'fiebre', id: 'pqQuisteFiebre', label: 'Temperatura mayor de 38 °C', type: 'checkbox' },
      { name: 'pcr', id: 'pqQuistePcr', label: 'Proteína C reactiva de 50 mg/L o más, o leucocitos mayores de 11 000', type: 'checkbox' },
      { name: 'otra', id: 'pqQuisteOtra', label: 'La imagen muestra otra causa que explica todo', type: 'checkbox' },
      { name: 'obst', id: 'pqQuisteObst', label: 'Cálculo u obstrucción de la vía urinaria o biliar', type: 'checkbox' },
      { name: 'clin', id: 'pqQuisteClin', label: 'Clínica: número de datos (dolor a la palpación; síntomas urinarios o quiste infectado previo; instrumentación reciente; inmunosupresión o diálisis)', type: 'select', options: ops([['', 'Selecciona'], ['0', '0'], ['1', '1'], ['2', '2 o más']]) },
      { name: 'cult', id: 'pqQuisteCult', label: 'Cultivo positivo de orina, sangre o del quiste', type: 'checkbox' },
      { name: 'img', id: 'pqQuisteImg', label: 'Imagen: número de datos (quiste complejo nuevo, gas, pared gruesa, realce, inflamación alrededor)', type: 'select', options: ops([['', 'Selecciona'], ['0', '0'], ['1', '1'], ['2', '2 o más']]) },
      { name: 'resp', id: 'pqQuisteResp', label: 'Mejoró con antibiótico', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.sitio || v.clin === '' || v.clin == null || v.img === '' || v.img == null) return null;
      if (v.obst && v.fiebre) return { titulo: 'Obstrucción con fiebre: drenar hoy', color: C_ROJO, detalle: ['Cultivos y antibiótico intravenoso ya.', v.sitio === 'rinon' ? 'Urología de urgencia.' : 'Drenaje biliar de urgencia.', 'El quiste se estudia después.'] };
      if (!v.fiebre && !v.pcr) return { titulo: 'Más probable un quiste que sangró', color: C_VERDE, detalle: ['Sin fiebre y sin inflamación, no dar antibiótico.', 'Analgesia sin AINE, líquidos y revisar hemoglobina.', 'Volver si hay fiebre.'] };
      if (v.otra) return { titulo: 'Quiste infectado poco probable', color: C_AZUL, detalle: ['Tratar la causa encontrada.', 'Replantearlo si no mejora.'] };
      const grupos = [Number(v.clin), v.cult ? 1 : 0, Number(v.img), v.resp ? 1 : 0];
      const datos = grupos.reduce((a, b) => a + b, 0), cats = grupos.filter(x => x > 0).length;
      const tx = v.sitio === 'rinon'
        ? 'Quinolona o trimetoprim con sulfametoxazol, según cultivo, por 4 a 6 semanas.'
        : 'Cefalosporina de tercera generación intravenosa, con o sin quinolona, por 4 semanas o más.';
      if (!(v.fiebre && v.pcr)) return { titulo: 'Cuadro incompleto', color: C_AMBAR, detalle: ['Falta fiebre o falta inflamación en sangre.', 'Cultivos, imagen y revisar de nuevo en 24 horas.'] };
      if (datos >= 2 && cats >= 2) return { datos, cats, titulo: 'Quiste infectado probable', color: C_ROJO, detalle: [`${datos} datos de ${cats} categorías.`, 'Cultivos antes del antibiótico.', tx, 'Sin mejoría en 48 a 72 horas: repetir imagen y valorar drenaje.'] };
      return { datos, cats, titulo: 'No cumple todavía', color: C_AMBAR, detalle: ['Se piden al menos 2 datos de 2 categorías distintas.', 'Cultivos e imagen. PET con FDG si se necesita confirmar.', 'No retrasar el antibiótico si se ve grave: la pielonefritis se le parece.'] };
    },
    format: r => formatear(r, 'Adaptado de las figuras 16 y 33 de la guía KDIGO 2025, que vienen de un consenso de expertos.')
  }
];
export default { calculators };
