# Propuesta de correcciones (10 dic 2026)

Nada de esto está aplicado todavía. Cada punto dice qué se cambia, dónde y qué queda igual.

---

## 1. "Cirrosis hepática" pasa a "Cirrosis"

El título del tema ya dice "Cirrosis". Lo que queda con "hepática" son **32 menciones en 15 archivos**:

| Tipo | Cuántas | Ejemplo |
|---|---|---|
| Referencias al tema desde otros temas | 15 | "ver el tema de Cirrosis Hepática" (hiperesplenismo, obesidad, coagulación, choque, LRA, transfusión, delirium, factores de riesgo CV) |
| Etiqueta del temario | 1 | "Cirrosis hepática y sus complicaciones (ascitis, PBE...)" |
| Texto clínico | 16 | "secundaria a cirrosis hepática", "Cirrosis hepática Child-Pugh B o C", "La cirrosis hepática es el estadio final..." |

**Propuesta:** cambiar las 32.

**No se toca:** el identificador interno `cirrosis-hepatica` (nombre de carpeta y llave de las notas de los usuarios: si se renombra, se pierden todas las notas del tema) ni la bibliografía.

---

## 2. Quitar los contadores de temas construidos

Dónde aparece hoy y qué propongo:

| Lugar | Hoy dice | Propuesta |
|---|---|---|
| Portada de acceso (antes de entrar) | "185 de 319 temas · Llevamos 185 de los 319 temas del programa..." | Cambiar la tarjeta por "Temario completo de Medicina Interna", sin números |
| Cada bloque del Temario, al abrirlo | "12/22 subtemas construidos · 55 %" con su barra | Quitar la línea y la barra |
| Ayuda "Tu progreso" | menciona "todos los temas construidos" | Sale sola con el texto corto del punto 5 |

**Se queda:** el panel de Admin ("Camino a la meta"), que es solo para ti y para mí; la etiqueta "En desarrollo" en los subtemas que faltan; y "Temas empezados (de 123)", que es progreso del residente, no cobertura. Si quieres que el "(de 123)" también se vaya, dímelo.

---

## 3. Quitar el bloque "R1" de arriba del Temario

Es el primer bloque del Temario ("Acceso rápido a los 5 temas evaluados en el kardex..."). Lo revisé: **los 5 grupos que contiene (Semiología, Fallas orgánicas, Neurología, Neumología, Dermatología) ya viven en su bloque de siempre**, así que quitarlo no esconde ningún tema. Solo se borra el atajo.

---

## 4. El examen se reanuda donde lo dejaste

**Causa.** El avance del examen vive solo en la memoria de la pestaña. En el banco de cada tema es peor: cada vez que lo abres, el código arranca un examen nuevo desde la pregunta 1. Las respuestas sí se guardaban (cuentan en tu progreso); lo que se perdía era el lugar.

**Propuesta, para los dos (banco del tema y examen simulado):**

- Se guarda en tu cuenta, como el resto del progreso: el orden de las preguntas, en cuál vas y tu puntaje. Así se reanuda también si cierras la app o cambias de dispositivo.
- Al volver a abrir el banco de un tema con un examen a medias, sale: **"Ibas en la pregunta 11 de 35 · Continuar / Empezar de nuevo"**.
- En Inicio, si hay un examen simulado a medias, el botón dice **"Continuar examen (11 de 35)"** además de "Nuevo examen".
- El cronómetro del simulado se pausa mientras estás fuera.
- Si te sales a la mitad de un caso en cascada, al volver retomas ese caso desde su primer paso (sus pasos se califican juntos al final).
- Si el banco del tema cambió desde que empezaste (agregamos o quitamos preguntas), ese examen guardado se descarta y empieza uno nuevo, para no mostrarte una pregunta equivocada.
- Al terminar el examen, se borra el guardado.

---

## 5. Imágenes y representaciones visuales: cuántas faltan

Lo que viste es el recuadro **"Sin representación visual disponible"**, que sale al abrir un **estigma** que no tiene imagen. Conteo hecho cargando los 123 temas reales en el navegador:

### Estigmas (la lista de signos clásicos de cada tema)

| | Cantidad |
|---|---|
| Estigmas en total | 578, en 61 temas |
| **Sin ninguna imagen** (muestran el recuadro vacío) | **569 (98 %)** |
| Solo con enlace a una foto externa | 7 |
| Con imagen dentro de la app | 2 (las dos cargadas desde wikidoc.org, un sitio externo que puede dejar de responder) |
| Temas cuyos estigmas no tienen **ninguna** imagen | 60 de 61 (solo Cirrosis tiene algunas) |

Por tema: 28 temas con 12 estigmas sin imagen cada uno (casi toda Neumología, Neurología, Medicina Crítica, Tiroides), 13 temas con 8, 4 con 7, 13 con 6, 1 con 9, 1 con 11, y Cirrosis con 3 de 12.

### Figuras didácticas (diagramas dentro de los temas)

| | Cantidad |
|---|---|
| Figuras definidas | 94, en 34 temas |
| Temas sin ninguna figura | 89 de 123 |
| Fichas de complicación con figura | 35 de 1048 (3 %) |
| Figuras rotas (que se nombran pero no existen, o imagen que falta) | **0** |

O sea: no hay nada roto; lo que hay es mucho hueco.

**Propuesta inmediata (pequeña):** quitar el recuadro "Sin representación visual disponible". El estigma sin imagen se abre con su descripción y nada más, en vez de anunciar lo que falta. La etiqueta "Foto" / "Info" de la lista ya avisa cuál tiene imagen.

**Lo de llenar los 569 huecos** es trabajo de contenido aparte (buscar imágenes con licencia que permita usarlas, o dibujar), y lo dejaría para decidirlo después con calma.

---

## 6. Textos más cortos para los botones "?"

Hay 4 botones "?" en Inicio. **Edita la columna "Propuesta corta" como quieras** y me avisas; aplico lo que quede escrito aquí.

| Botón | Palabras hoy | Propuesta corta (edítala) |
|---|---|---|
| Tu progreso | 330 | El aro es tu porcentaje de aciertos en todos tus intentos. La barra cuenta cada pregunta una sola vez, según tu último intento: verde acertada, rojo fallada, gris sin contestar. "Tu semana" se cumple con 3 días de estudio, y la racha cuenta semanas seguidas, no días. |
| Fichas de repaso | 110 | Las fichas de cada tema se desbloquean cuando contestas todo su banco de preguntas. Después vuelven según cómo las califiques: "Otra vez" pronto, "Fácil" mucho después. Repasa primero las vencidas. |
| Exámenes simulados | 75 | Mezcla preguntas de los temas que elijas, con cronómetro. Eliges cuántas y la dificultad; "Priorizar lo que te cuesta" saca primero lo que te toca repasar. Cada examen queda en tu historial. |
| Tus herramientas | 170 | Atajos a lo que más usas. Con Editar los quitas o reordenas, y con Agregar herramienta sumas cualquiera (hasta 6). Se guardan en tu cuenta. Si abres seguido una que no tienes, la app te propone agregarla. |

Dos notas:
- La ayuda de exámenes hoy dice "Repaso inteligente", pero la opción en pantalla se llama "Priorizar lo que te cuesta". La versión corta ya usa el nombre real.
- La ayuda de herramientas hoy aclara que el conteo de uso "se guarda con tu cuenta, como describen los términos". La versión corta lo quita; los términos lo siguen diciendo.

---

## Cómo se haría

Todo en un solo cambio, con la suite (`tests.html`) en verde, pruebas nuevas para la reanudación del examen y el bump de caché. Una cosa a tener en cuenta: en la carpeta está sin commit el tema de Valoración geriátrica integral, que también toca `registry.js`, `sw.js` y `tests.js`. Conviene commitear ese tema primero, por separado, para que no se mezclen.
