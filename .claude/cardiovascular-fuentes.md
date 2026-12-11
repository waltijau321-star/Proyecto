# Cardiovascular: plan de fuentes

Bloque **II del temario, 22 ítems, 4 construidos al empezar (11 el 22 nov 2026)** (`miocardiopatias`, `hipertension-arterial`,
`sindrome-aortico-agudo`, `enfermedad-arterial-periferica`). Escrito el 19 de noviembre de 2026,
cuando Walter eligió seguir los temas por este bloque. Mismo patrón que
`.claude/infectologia-fuentes.md` y `.claude/reumatologia-fuentes.md`: las fuentes antes de
escribir, leídas del PDF y no deducidas del nombre del archivo.

## Por qué este bloque y no el orden que traía T8

T8 del plan de mejoras mandaba seguir con VIH y después lupus. Medido el 19 de noviembre:

- **Ítems por módulo.** Infectología son 19 módulos para 20 ítems y Reumatología 13 para 16: algo
  más de un ítem por tema. Aquí la mayoría de los módulos cubren **dos o tres**. La puerta de
  Producto abre en 190 ítems y el temario va en 158; con este bloque se llega en la mitad de
  sesiones.
- **Demanda sin destino.** Contado sobre `content.js` con límites de palabra: "insuficiencia
  cardiaca" sale **431 veces en 56 temas**, "fibrilación auricular" 183 en 23, TEP o TVP 79 en 26,
  pericarditis o taponamiento 85 en 15. Como comparación, VIH sale 190 en 30.
- **Fuentes.** `Bibliografia/I. Sistema Cardiovascular/` trae **25 PDF**, casi todos guías de 2021
  a 2026 con recomendaciones graduadas, que es lo que deja escribir `criterios_dx` citando el grado.

## Las 25 portadas, abiertas una por una

Todas dicen lo que su nombre de archivo, con dos matices de fecha: `Baumgartner-2021` es la guía
**ESC 2020** de cardiopatías congénitas del adulto (publicada en el número de 2021) y
`Joglar-2024` es la **ACC/AHA/ACCP/HRS 2023** de fibrilación auricular (publicada en
*Circulation* en 2024). Hay que citarlas con el año del título.

### Tres PDF que no se pueden usar sin que Walter lo decida

Igual que las NCCN (ver `.claude/atribucion-citas.md`), tres archivos llevan una cláusula que
excluye expresamente el uso con inteligencia artificial:

| Archivo | Cláusula | Qué módulo afecta |
|---|---|---|
| `Contemporary_Management_of_Acute_Heart_Failure_JACC_2026_Memodi.pdf` | "All rights reserved, including those for text and data mining, AI training, and similar technologies". Además, la portada lleva la marca de un canal de Telegram que redistribuye artículos | insuficiencia cardiaca. **Se deja fuera**: el módulo se escribe con la ESC 2021 y la AHA 2022 |
| `Baumgartner-et-al-2021-ESC-ACHD-guideline.pdf` | "No part of this publication may be ... used for text and data mining, or used for training artificial intelligence" | cardiopatías congénitas del adulto, que se queda sin fuente |
| `Mazzolai-et-al-2024-ESC-PAD-aortic-guideline.pdf` | la misma cláusula de Oxford University Press | ninguno nuevo; **pero `enfermedad-arterial-periferica`, ya publicado, la cita** |

Las demás guías ESC (2021 de IC, 2023 de SCA, 2024 de SCC, 2024 de FA, 2025 de miocarditis y
pericarditis) dicen "for personal and educational use only" sin mencionar la minería ni la IA, y las
AHA/ACC dicen "Multiple copies, modification, alteration ... are not permitted". En la AHA/ACC 2026
de TEP la cláusula de minería aparece solo al pie de **una figura adaptada** de *JAMA*, no en la guía.

**Decisión de Walter pendiente**: si la cláusula de OUP pesa como la de la NCCN, el tema
`enfermedad-arterial-periferica` tiene que revisarse.

### Ediciones que faltan

Comprobado con `find Bibliografia -iname`:

- **Falta la actualización ESC 2023 de insuficiencia cardiaca** (McDonagh, *Eur Heart J*
  2023;44:3627). Es la que sube los iSGLT2 a clase I en la FEVI levemente reducida y en la
  preservada. Mientras no esté, ese punto se cita a la **AHA/ACC/HFSA 2022**, con su grado (2a), y
  el módulo lo dice.
- **La de valvulopatías es la ESC/EACTS 2021**, y existe una ESC/EACTS 2025. Antes de escribir el
  módulo de valvulopatías hay que conseguir la 2025 o declarar el límite.
- **No hay guía de taquicardia supraventricular** (la ESC 2019 no está). Las taquicardias por
  reentrada nodal y por vía accesoria se quedan sin fuente propia; las ventriculares las cubre la
  ESC 2022.

## Los módulos propuestos, para los 18 ítems que faltan

| Módulo | Ítems del temario | Fuente principal |
|---|---|---|
| `insuficiencia-cardiaca` | IC aguda descompensada y EAP; IC crónica con FEVI reducida y preservada; dispositivos y terapias avanzadas (**3**) | ESC 2021 (McDonagh) + AHA/ACC/HFSA 2022 (Heidenreich) + Definición Universal 2026 (Walsh) + ISHLT 2023 de asistencia circulatoria (Saeed) |
| `cardiopatia-isquemica` | angina estable y pruebas de isquemia; SCA y reperfusión; choque cardiogénico (**3**) | ESC 2024 de SCC (Vrints) + ESC 2023 de SCA (Byrne) + ACC/AHA 2025 de SCA (Rao) + AHA 2017 de choque cardiogénico (van Diepen) |
| `fibrilacion-auricular` | FA y flutter, anticoagulación (**1**) | ESC 2024 (Van Gelder) + ACC/AHA 2023 (Joglar) |
| `arritmias` | taqui y bradiarritmias sintomáticas; marcapasos y desfibriladores (**2**) | ESC 2021 de estimulación y resincronización (Glikson) + ESC 2022 de arritmias ventriculares (Zeppenfeld). Sin fuente para la TSV |
| `enfermedad-tromboembolica-venosa` | TVP y TEP; tromboflebitis superficial (**2**) | AHA/ACC 2026 de TEP (Creager) + CHEST 2021 (Stevens), que es la que trata la trombosis venosa superficial |
| `pericarditis-miocarditis` | pericarditis y taponamiento; miocarditis (**2**) | ESC 2025 de miocarditis y pericarditis, una sola guía para los dos |
| `valvulopatias` | valvulopatías nativas y protésicas; cardiopatía reumática (**2**) | ESC/EACTS 2021 (falta la 2025) + OMS 2024 de fiebre reumática |
| `cardiopatias-congenitas-adulto` | cardiopatías congénitas del adulto (**1**) | **Hecho el 10 dic 2026**: guía ACC/AHA/HRS/ISACHD/SCAI 2025 (Gurvitz, Circulation 2026), que Walter descargó y está en Bibliografia/ sin cláusula anti-IA |
| cor pulmonale | **1** | **Hecho el 6 dic 2026**: ficha "Cor pulmonale" en `hipertension-pulmonar`, citada campo por campo contra la ESC/ERS 2022 de HP, GOLD 2027 (criterios de oxígeno con cor pulmonale, ensayos NOTT y MRC) y Rubin 2018 (la definición de Fishman). La guía europea no usa el término. `epoc` tiene además su ficha "Hipertensión pulmonar y cor pulmonale", que no la contradice |
| HTA secundaria | **1** | **no se enlaza** a `hipertension-arterial`: su propia ficha dice "Este tema no la desarrolla a fondo (es objeto de un tema propio)". Pide módulo, y comparte terreno con el hiperaldosteronismo del bloque VII |

Los siete primeros módulos cubren **15 de los 18 ítems** con fuentes que ya están en el repo.

## Solape con lo construido: enlazar, no repetir

| Ya existe | Dónde | Qué hace el módulo nuevo |
|---|---|---|
| IC avanzada refractaria | `miocardiopatias` | `insuficiencia-cardiaca` la enlaza; su ficha de dispositivos va a las indicaciones de resincronización, DAI y asistencia |
| Arritmias ventriculares malignas; FA y tromboembolismo | `miocardiopatias` | se escriben desde la miocardiopatía; los módulos de arritmias van a la enfermedad en general |
| Choque cardiogénico | `estado-de-choque` | `cardiopatia-isquemica` cubre el del infarto (van Diepen) y enlaza la ficha general |
| Ritmos de paro | `soporte-vital-avanzado` | `arritmias` no repite la reanimación |
| Portador de marcapasos o desfibrilador; paciente con stent | `valoracion-preoperatoria` | se enlazan desde `arritmias` y `cardiopatia-isquemica` |
| Trombofilias | `coagulacion-trombofilias` | `enfermedad-tromboembolica-venosa` enlaza el estudio de trombofilia |

## Orden

1. **`insuficiencia-cardiaca`**: la mayor demanda del repo (431 menciones), tres ítems y cuatro
   fuentes completas.
2. **`cardiopatia-isquemica`**: tres ítems y las cuatro guías más nuevas de la carpeta.
3. **`fibrilacion-auricular`** y **`enfermedad-tromboembolica-venosa`**: dos guías por tema, y
   juntos cierran la anticoagulación.
4. **`pericarditis-miocarditis`**, de una sola guía de 2025.
5. **`arritmias`**, declarando que la TSV no tiene fuente.
6. **`valvulopatias`**, cuando esté la ESC/EACTS 2025.

## Estado

- **19 nov 2026**: plan escrito y **`insuficiencia-cardiaca` construido**: 12 fichas (8 formas de
  la enfermedad o de su tratamiento y 4 complicaciones), 40 preguntas (36 sueltas y 4 cascadas),
  32 fichas de memoria, 6 calculadoras y 2 figuras de tabla, a **cero huecos** en la regla mínima
  de citas (`ATRIB_TOTAL_MINIMO` de 2054 a 2090). Cubre los tres ítems de IC del temario, que pasa
  de 158 a 161 de 319. Suite 3029/3029, caché `residentemed-9ffe4964a8`. **Sin commit**.
  Lo que conviene saber antes del siguiente módulo:
  - la bibliografía quedó en **tres** fuentes (ESC 2021, AHA 2022 y la Definición Universal
    2026); la ISHLT 2023 está en la carpeta pero no se citó, porque lo que el tema dice de la
    asistencia ventricular sale entero de la ESC;
  - el motor **no pinta citas en `factores_riesgo`**: una ficha con 17 campos citados enseña 16
    superíndices, y está bien;
  - la calculadora de péptidos se cruzó contra el caso 3 del quiz y por eso, en el obeso, un valor
    bajo ya no se titula "hace improbable": era la misma cifra enseñando dos cosas distintas.
- **21 nov 2026**: `insuficiencia-cardiaca` publicado (commit `fdce5fe`, build verde, caché
  `residentemed-9ffe4964a8` en miosler.com). **`cardiopatia-isquemica` construido**: 12 fichas (6
  formas de la enfermedad y el tratamiento común, 6 complicaciones del infarto), 40 preguntas, 32
  fichas de memoria, 5 calculadoras y 2 figuras de tabla, a cero huecos (`ATRIB_TOTAL_MINIMO` de
  2090 a 2126). Cubre angina estable, SCA y reperfusión, y choque cardiogénico: el temario pasa de
  161 a 164 de 319. Suite 3054/3054, caché `residentemed-156c54f00d`. Publicado el mismo día
  (commit `33ec02e`, build verde). Lo que conviene saber:
  - las cuatro guías se revisaron buscando cláusulas contra la IA y **ninguna la tiene**;
  - la ESC 2023 deja en su **suplemento**, que no está en el repo, los cortes del algoritmo 0 h/1 h
    de troponina, la tabla de puntos del GRACE, las dosis de los fibrinolíticos y sus
    contraindicaciones. Las dos últimas se citan a la **ACC/AHA 2025** (Tablas 13 y 14); los cortes
    de troponina y el GRACE no se calculan, se explican;
  - la tabla del modelo **RF-CL** de la ESC 2024 sale desordenada en texto: se renderizó la página
    como imagen (PyMuPDF) y se transcribió desde ahí, cotejando las 30 casillas con el texto;
  - al verificar las figuras en oscuro apareció un defecto del **motor**, no del tema: las etiquetas
    `.figure-tag.fail` y `.dys` tenían colores fijos sin variante oscura (1,8:1 y 2,1:1). Arreglado
    en `engine/styles.css` (4,7:1 y 5,5:1, sin cambio en claro); afecta a las 23 figuras de otros
    temas que usan esas etiquetas.
- **22 nov 2026**: **`fibrilacion-auricular` construido**: 14 fichas (10 formas de la enfermedad, su
  tratamiento y dos situaciones especiales, y 4 complicaciones), 40 preguntas, 32 fichas de memoria,
  5 calculadoras (CHA₂DS₂-VA, dosis de los anticoagulantes directos, cardioversión, frecuencia y
  terapia combinada) y 2 figuras de tabla, a cero huecos (`ATRIB_TOTAL_MINIMO` de 2126 a 2168).
  Cubre "Fibrilación y flutter auricular, anticoagulación": el temario pasa de 164 a 165 de 319.
  Suite 3079/3079, caché `residentemed-0c2c6012be`. Publicado el 29 nov junto al Detsky rehecho de
  VPO (commits `943ded8` y `444e401`, build verde, caché `residentemed-b88ee484a5`). Lo que conviene
  saber:
  - las dos guías se revisaron buscando cláusulas contra la IA y **ninguna la tiene**;
  - la ESC 2024 cambió a **CHA₂DS₂-VA** (sin sexo). Los umbrales por sexo de la ACC/AHA 2023
    (2 y 3 para recomendar, 1 y 2 para considerar) dejan al paciente en el mismo escalón, y la
    calculadora lo enseña. Al comprobarlo apareció un defecto en `engine/general-calc.js`: la
    CHA₂DS₂-VASc general decidía sobre el total y le decía "recomendada" a una mujer con un solo
    factor además del sexo. Ahora decide sobre los puntos sin el sexo, con prueba en `tests.js`;
  - la Tabla 11 (dosis de los anticoagulantes directos), la 12, la 13 y la Figura 14 salen
    desordenadas en texto: se leyeron como imagen. La Tabla 11 imprime "creatinina ≥133 mmol/L",
    errata por µmol/L (1,5 mg/dL);
  - la Figura 11 (hemorragia en el anticoagulado) pone el "retrasar 1 a 2 dosis" en la hemorragia
    **menor**, no en la mayor: el primer borrador lo tenía mal y se corrigió leyendo la imagen;
  - ninguna de las dos guías da la fórmula del aclaramiento: la calculadora usa Cockcroft-Gault, la
    de las fichas técnicas de las que sale la Tabla 11, igual que la de VPO;
  - ninguna describe la morfología del electrocardiograma del flutter ni de la FA preexcitada, así que
    el tema no la escribe.
- **29 nov 2026**: **`enfermedad-tromboembolica-venosa` construido**: 12 fichas (10 de la
  enfermedad, sus formas y su tratamiento, y 2 complicaciones: TEP recurrente pese a la
  anticoagulación y enfermedad tromboembólica crónica), 40 preguntas, 32 fichas de memoria, 6
  calculadoras (sospecha de TEP con Wells, PERC y dímero D por edad o YEARS; PESI y sPESI; categoría
  clínica A a E; elección del anticoagulante; duración; trombosis superficial) y 2 figuras de tabla,
  a cero huecos (`ATRIB_TOTAL_MINIMO` de 2210 a 2245). Cubre "Trombosis venosa profunda y
  tromboembolia pulmonar" y "Tromboflebitis superficial": el temario pasa de 166 a 168 de 319.
  Suite 3133/3133, caché `residentemed-158bc4d46e` (re-verificado el 4 dic). **Sin commit.** Lo que
  conviene saber:
  - la premisa del plan era buena: la **CHEST 2021 sí trata la trombosis superficial**
    (recomendaciones 18 a 20). Un grep de "superficial" daba cero por la ligadura "ﬁ" del texto
    extraído; normalizar antes de concluir que una guía no trata algo;
  - la AHA/ACC 2026 **no tiene cláusula contra la IA en su cuerpo**, pero sí al pie de su Tabla 3,
    material adaptado de Klok 2008 (JAMA), que es la **escala de Ginebra** revisada simplificada.
    Por eso el tema no la transcribe; usa Wells y PERC, que no son ese material;
  - para la trombosis superficial se añadió una fuente **externa** en acceso abierto, la SVS/AVF/AVLS
    2023 de varices, parte II (PMC11523430), que **no está en `Bibliografia/`**. Se usa solo para lo
    que la CHEST no precisa (3 cm de la unión safenofemoral, al menos 5 cm de longitud, no usar HBPM
    ni AINE en los troncos safenos); revisada, sin cláusula contra la IA;
  - las Figuras 2 y 3 y la Tabla 9 de la AHA (categorías, manejo por categoría, duración) salen
    desordenadas en texto: se leyeron como imagen;
  - ninguna de las tres fuentes da las **dosis de las heparinas de bajo peso molecular**, el **Wells
    para TVP** ni el algoritmo diagnóstico de la TVP, así que el tema no los escribe.
  Publicado el 4 dic (`da18ffa`).
- **4 dic 2026**: **`pericarditis-miocarditis` construido**: 13 fichas (11 de la enfermedad, sus
  formas, su tratamiento y sus poblaciones, y 2 complicaciones: pericarditis constrictiva y
  miocardiopatía inflamatoria con las secuelas de la miocarditis), 40 preguntas (36 sueltas y 4
  cascadas), 32 fichas de memoria, un caso guiado de miopericarditis, 5 calculadoras (criterios
  diagnósticos del síndrome miopericárdico, riesgo, triaje del derrame con riesgo de taponamiento,
  dosis y duración del tratamiento, descenso de la prednisona) y 2 figuras de tabla, a cero huecos
  con una sola fuente (`ATRIB_TOTAL_MINIMO` de 2245 a 2284). Cubre "Pericarditis y taponamiento
  cardiaco" y "Miocarditis": el temario pasa de 168 a 170 de 319, Cardiovascular a 15 de 22.
  Suite 3158/3158, caché `residentemed-569c15c67c`. **Sin commit.** Lo que conviene saber:
  - la guía **se contradice en tres sitios**, y la calculadora no elige por ella, lo dice:
    la Figura 12 del triaje pone "≥6" y su leyenda y el texto dicen "más de 6 de al menos dos
    categorías" (6 justos sale ámbar con la nota de los dos cortes); la colchicina una vez al día es
    "<70 kg" en la Tabla 13 y "≤70 kg" en la prevención del síndrome poslesión (70 kg justos llevan
    nota); y 25 mg de prednisona cae en dos filas de la Tabla 14 (se usa la del descenso lento);
  - el "75%" de la guía es de casos **no complicados que remiten solos** entre los no
    seleccionados, no "75% de bajo riesgo": el primer borrador lo tenía mal;
  - lo que el borrador afirmaba y la guía no dice se quitó en vez de buscarle fuente (por ejemplo,
    la pericardiectomía en la pericarditis recurrente);
  - se enlaza en vez de repetir: el taponamiento por disección va en `sindrome-aortico-agudo`, la
    comparación entre constricción y miocardiopatía restrictiva en `miocardiopatias`, la
    tuberculosis extrapulmonar en `tuberculosis` y el choque obstructivo en `estado-de-choque`.
  Publicado el 4 dic (`d4ec1e7`).
- **4 dic 2026**: **`arritmias` construido**: 15 fichas (12 de arritmias, su manejo urgente y los
  dispositivos, y 3 complicaciones: tormenta eléctrica, complicaciones de los marcapasos y los DAI,
  y miocardiopatía inducida por extrasístoles), 40 preguntas (36 sueltas y 4 cascadas), 32 fichas
  de memoria, un caso guiado de síncope con bloqueo bifascicular, 5 calculadoras (bradicardia con
  pulso, taquicardia con pulso, indicación de marcapasos, puntuación modificada del QT largo y
  extrasístoles ventriculares) y 2 figuras de tabla, a cero huecos con tres fuentes
  (`ATRIB_TOTAL_MINIMO` de 2284 a 2323). Cubre "Taquiarritmias y bradiarritmias sintomáticas" y
  "Marcapasos y desfibriladores": el temario pasa de 170 a 172 de 319, Cardiovascular a 17 de 22.
  Suite 3183/3183, caché `residentemed-d8c07dd463`. Publicado el 4 dic (`4d489a2`), build verde y
  el sitio sirve esa caché. Lo que conviene saber:
  - la tercera fuente es la **AHA 2025 de soporte vital avanzado** (Wigginton, en
    `Bibliografia/II. .../Choque, sepsis y soporte vital/`): sus Figuras 6 y 8 son la bradicardia y
    la taquicardia **con pulso**, y cubren el manejo **agudo** de la taquicardia de QRS estrecho. El
    hueco de la TSV se queda solo en el tratamiento **crónico** (ablación de la reentrada nodal,
    fármacos de mantenimiento), y el tema lo dice;
  - **el magnesio de la torsade tiene dos clases**: I C en la ESC 2022 y 2b C-LD en la AHA 2025. El
    tema da las dos y no elige;
  - ninguna fuente trae una **fórmula de corrección del QT**, así que no hay calculadora de QTc: la
    del QT largo pide el intervalo del QTc ya medido. La Tabla 10 de la ESC 2022 no trae la nota de
    la puntuación de Schwartz original que impide sumar torsade y síncope, y se suman;
  - el **hematoma de la bolsa** sale 2,1 a 5,3% en la Tabla 12 de la ESC 2021 y 2,1 a 9,5% en su
    texto: el tema no da la cifra;
  - la tabla de **modos de estimulación** y las definiciones de los trastornos de conducción están
    en el suplemento de la ESC 2021, que no está en el repo;
  - se enlaza en vez de repetir: la parada y la energía de la descarga en `soporte-vital-avanzado`,
    la FA en `fibrilacion-auricular`, el DAI de prevención primaria y la resincronización en la IC
    en `insuficiencia-cardiaca`, las arritmias de cada miocardiopatía en `miocardiopatias` y el
    portador de un dispositivo ante la cirugía en `valoracion-preoperatoria`.
- **4 dic 2026**: **Walter eligió valvulopatías con la ESC/EACTS 2021**, declarando el límite, en
  vez de esperar a la 2025. **`valvulopatias` construido**: 15 fichas (6 de valvulopatías nativas,
  2 de fiebre reumática y cardiopatía reumática, 3 de prótesis y embarazo, y 4 complicaciones de
  las prótesis: trombosis, disfunción de la bioprótesis, fuga paravalvular con hemólisis, e INR
  excesivo o sangrado con antivitamina K), 40 preguntas (36 sueltas y 4 cascadas), 32 fichas de
  memoria, un caso guiado de insuficiencia aórtica grave asintomática con aorta dilatada, 6
  calculadoras (gravedad de la estenosis aórtica con el calcio por TC, indicación y modo de
  intervenir, cirugía de la insuficiencia aórtica y de la aorta, cirugía de la insuficiencia mitral
  primaria, INR objetivo de la prótesis mecánica con el manejo del INR alto, y criterios de Jones)
  y 2 figuras de tabla, a cero huecos con dos fuentes (`ATRIB_TOTAL_MINIMO` de 2323 a 2362). Cubre
  "Valvulopatías nativas y protésicas" y "Cardiopatía reumática": el temario pasa de 172 a 174 de
  319, Cardiovascular a 19 de 22. Suite 3208/3208, caché `residentemed-91afdccfac`. Publicado el
  5 dic (`34cad74`), build verde y el sitio sirve esa caché. Lo que conviene saber:
  - **el límite va escrito en el tema**: la definición dice en pantalla que existe una ESC/EACTS
    2025 que no está en la bibliografía; donde la 2025 haya movido un umbral o una clase, el tema
    no lo sabe. Cuando llegue el PDF, se repasan los umbrales de las calculadoras primero;
  - la segunda fuente es la **OMS 2024 de fiebre reumática** (CC BY-NC-SA 3.0 IGO, página impresa
    = página del PDF menos 20). **Su Tabla 1 de Jones se contradice con su texto**: pone
    "Monoarthritis" entre los menores de riesgo moderado o alto, cuando ya es mayor en esa columna,
    y el texto de 4.5.1 dice "monoarthralgia". El tema y la calculadora siguen al texto, y la
    fiebre queda en 38,5 °C, que es lo único que la tabla da con número;
  - la **duración de la profilaxis secundaria** es de la ESC (10 años, de por vida en el de alto
    riesgo): la OMS no la fija. La vía oral en la valvulopatía grave (por las reacciones vasovagales
    a la inyección) es de la OMS, observación 7 de la recomendación 4;
  - la **On-X no está en la lista de trombogenicidad baja** de la Tabla 10 (sale solo en un ensayo
    de INR más bajo en posición aórtica), y la Medtronic Hall, que es de disco, sí: "las de disco
    son de alta" es casi cierto, no del todo;
  - lo que no se escribe por falta de fuente: la semiología de los soplos (se enlaza a
    `exploracion-cardiovascular`), la dosis del antibiótico de la faringitis (la OMS remite a AWaRe)
    y la duración de la profilaxis según la OMS;
  - se enlaza en vez de repetir: la endocarditis y su profilaxis en `endocarditis-infecciosa`, la
    anticoagulación de la FA sin valvulopatía en `fibrilacion-auricular`, la insuficiencia
    cardiaca en `insuficiencia-cardiaca` y la disección en `sindrome-aortico-agudo`.
- **5 dic 2026**: **Walter eligió HTA secundaria.** **`hta-secundaria` construido**: 16 fichas (11 de
  abordaje y causas: sospecha y cribado, hiperaldosteronismo primario completo, renovascular, apnea,
  ERC, feocromocitoma, fármacos, Cushing, coartación, tiroides con paratiroides y acromegalia, y
  formas monogénicas; y 5 complicaciones: daño de órgano del hiperaldosteronismo, hiperpotasemia
  tras la suprarrenalectomía, síndrome de Pickering, lesión renal aguda por bloqueo del SRA y crisis
  adrenérgica), 40 preguntas, 32 fichas de memoria, un caso guiado (hiperaldosteronismo unilateral),
  4 calculadoras (a quién cribar y con qué, cociente aldosterona/renina, pruebas de confirmación y
  revascularización renal) y 2 figuras de tabla, a cero huecos con seis fuentes
  (`ATRIB_TOTAL_MINIMO` de 2362 a 2407). Cubre "HTA secundaria" y, como la ficha del
  hiperaldosteronismo está completa, también "Hiperaldosteronismo primario" del bloque VII
  (Endocrinología): el temario pasa de 174 a 176 de 319, Cardiovascular a 20 de 22. Si Walter
  prefiere que ese ítem espere a un módulo endocrino propio, se revierte una línea de
  `topics/temario-index.js`. Suite 3233/3233, caché `residentemed-d7d48db14c`. Publicado el 5 dic
  (`e226704`), build verde y el sitio sirve esa caché.
  Lo que conviene saber:
  - fuentes: ESC 2024 y AHA/ACC 2025 de HTA, Endocrine Society 2016 de hiperaldosteronismo
    (existe una de 2025 que no está en el repo, y la definición lo dice en pantalla), ESE 2023 de
    incidentaloma (CC BY 4.0), Pituitary Society 2021 de Cushing y KDIGO 2021 de PA en la ERC.
    Ninguna con cláusula anti-IA;
  - **el texto extraído de la Endocrine Society pierde los signos < y >**: los umbrales de las
    Tablas 6 y 7 y de la recomendación 2.1 se comprobaron sobre la imagen de la página, no sobre
    el texto;
  - la dosis de espironolactona difiere entre fuentes (Endocrine Society, 12,5 a 25 mg hasta 100;
    ESC, 50 a 100 mg ampliable a 300 a 400) y el tema da las dos. La ESC escribe para el labetalol
    de la crisis adrenérgica "1–2 mg/kg twice weekly", errata evidente que no se reproduce;
  - la ESC llama al hiperaldosteronismo "the most common form of secondary hypertension"; que la
    apnea sea la más frecuente solo aparece en el título de una referencia, así que no se afirma
    (la Tabla 10 de la AHA/ACC le da 25 a 50%);
  - lo que no se escribe por falta de fuente: no hay guía de feocromocitoma en el repo (Lenders
    2014), la coartación queda corta porque la ESC 2020 de congénitas del adulto tiene cláusula
    anti-IA, y el tratamiento del Cushing y de la acromegalia queda fuera; el STOP-Bang y el índice
    de apnea viven en `apnea-sueno`;
  - el campo `shared` de las calculadoras está reservado a VPO: un tema que lo use hace fallar la
    prueba "ningun otro tema usa campos compartidos".
- **Siguiente**: cor pulmonale quedó cubierto el 6 dic con una ficha en `hipertension-pulmonar`.
  Queda 1 ítem, congénitas del adulto, sin fuente utilizable (la ESC 2020 tiene cláusula anti-IA;
  Walter iba a revisar la licencia de Stiller 2023). Mientras tanto la cola sigue con Ambulatoria,
  según el orden de la bitácora de `Osler.md`.
- **10 dic 2026: Cardiovascular completo (22/22).** `cardiopatias-congenitas-adulto` construido con
  la ACC/AHA/HRS/ISACHD/SCAI 2025 (Gurvitz; Circulation 2026;153(8):e115-e251), que Walter bajó a mano
  (la web pide verificación anti-bot y no se esquivó). PDF en
  `Bibliografia/I. Sistema Cardiovascular/Enfermedad valvular, pericárdica y miocárdica/`, texto en
  `txt/` (página del PDF = página e − 114). Licencia: solo los permisos estándar de la AHA, sin
  cláusula de minería ni de IA. Alcance para Medicina Interna: clasificación AP, principios generales
  (cirugía no cardíaca, cianosis, insuficiencia cardíaca, embarazo, genética) y nueve lesiones (CIA,
  CIV, conducto, coartación, Fallot, Ebstein, switch auricular, Fontan, Eisenmenger). 12 fichas, 8
  escalas, 3 calculadoras (`clasificacionAp`, `cierreCortocircuito`, `reemplazoPulmonarFallot`),
  40 entradas de quiz (36 + 4 cascadas), 32 tarjetas, caso de 5 pasos. ATRIB 2631 -> 2665, cero
  huecos. No se escribe: soplos, indicaciones de profilaxis de endocarditis ni prevalencia mundial,
  y Fallot y Ebstein no llevan tx_farmacologico porque la guía no lo da.
