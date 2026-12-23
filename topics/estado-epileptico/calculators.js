// topics/estado-epileptico/calculators.js

export const calculators = [
  {
    key: 'stess', title: 'STESS', accent: '#8c3a34',
    subtitle: 'Pronóstico al ingreso del estado epiléptico',
    incompleteMsg: 'Completa todos los campos.',
    fields: [
      { name: 'consciencia', id: 'ee-stess-consc', type: 'select', numeric: true, label: 'Nivel de consciencia', options: [
        { value: 0, label: 'Alerta o somnoliento/confuso (0)' }, { value: 1, label: 'Estuporoso o comatoso (1)' }] },
      { name: 'tipoCrisis', id: 'ee-stess-tipo', type: 'select', numeric: true, label: 'Peor tipo de crisis', options: [
        { value: 0, label: 'Parcial simple, parcial compleja, ausencia o mioclónica (0)' },
        { value: 1, label: 'Generalizada convulsiva (1)' },
        { value: 2, label: 'No convulsiva en coma (2)' }] },
      { name: 'edad', id: 'ee-stess-edad', type: 'select', numeric: true, label: 'Edad', options: [
        { value: 0, label: 'Menor a 65 años (0)' }, { value: 2, label: '65 años o más (2)' }] },
      { name: 'previas', id: 'ee-stess-previas', type: 'select', numeric: true, label: 'Antecedente de crisis previas', options: [
        { value: 0, label: 'Conocido (0)' }, { value: 1, label: 'No o desconocido (1)' }] }
    ],
    compute(v) {
      const score = v.consciencia + v.tipoCrisis + v.edad + v.previas;
      const pronostico = score >= 3 ? 'desfavorable (mayor riesgo de muerte o de no retornar al estado neurológico basal)' : 'favorable';
      return { score, pronostico };
    },
    format: r => `<strong>STESS ${r.score}/6</strong>: pronóstico ${r.pronostico}.`,
    fragment: r => `STESS ${r.score}/6`
  },
  {
    key: 'recurrencia1cx', title: 'Riesgo de recurrencia tras 1ª crisis', accent: '#966b35',
    subtitle: 'Orientación según los factores de la guía AAN/AES 2015 y los grupos del estudio MESS (no es un score validado)',
    incompleteMsg: 'Marca los factores presentes (puede dejar todos sin marcar).',
    fields: [
      { name: 'dano', id: 'ee-rec-dano', type: 'checkbox', label: 'Daño cerebral previo (ictus, traumatismo, infección del sistema nervioso central)' },
      { name: 'eeg', id: 'ee-rec-eeg', type: 'checkbox', label: 'Anomalía epileptiforme en el EEG' },
      { name: 'lesion', id: 'ee-rec-lesion', type: 'checkbox', label: 'Lesión estructural relevante en la neuroimagen' },
      { name: 'examen', id: 'ee-rec-examen', type: 'checkbox', label: 'Trastorno neurológico o examen anormal' },
      { name: 'nocturna', id: 'ee-rec-nocturna', type: 'checkbox', label: 'Crisis durante el sueño' },
      { type: 'note', text: 'El daño cerebral previo, el EEG, la imagen y la crisis nocturna son los factores de la guía AAN/AES 2015. El trastorno neurológico viene del estudio MESS (2006). El daño previo, la lesión en la imagen y el trastorno neurológico cuentan como uno solo, porque suelen reflejar la misma causa. Contar la crisis nocturna como un grupo más es una adaptación de esta herramienta: el estudio MESS no la incluye. No existe una fórmula validada para sumar factores: el resultado orienta la conversación sobre iniciar o no un FAE.' }
    ],
    compute(v) {
      const factores = [v.dano || v.lesion || v.examen, v.eeg, v.nocturna].filter(Boolean).length;
      const riesgo = factores === 0 ? 'bajo' : factores === 1 ? 'intermedio' : 'alto';
      return { factores, riesgo };
    },
    format: r => `<strong>Riesgo de recurrencia ${r.riesgo}</strong> (grupos de factores presentes: ${r.factores} de 3). Con riesgo intermedio o alto, discutir de forma individualizada el inicio de un FAE.<br><span style="opacity:.8;">Referencia publicada, no un cálculo para este paciente: 21 al 45% de recurrencia en los 2 primeros años (AAN/AES 2015); del 24 al 65% según la causa y el EEG (Berg y Shinnar, 1991).</span>`,
    fragment: r => `riesgo ${r.riesgo} (${r.factores} de 3 grupos de factores)`
  }
];

export const combinedNote = null;

export default { calculators, combinedNote };
