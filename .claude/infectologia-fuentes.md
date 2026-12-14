# Infectología: plan de fuentes

Bloque **X del temario, 20 ítems**. Cuando se escribió este plan había 0 construidos; hoy van 5
(121, 122, 123, 124 y 129, ver Estado). Este documento es el paso previo a escribir:
qué módulos se hacen, qué fuente sostiene cada uno, qué solapa con lo que ya existe y **qué falta
por conseguir**.

Sigue el patrón que funcionó en Dermatología (13 ítems → 9 módulos) y en Reumatología (16 → 13):
las fuentes antes de escribir, leídas del PDF y no deducidas del nombre del archivo.

## Lo que ya hay en el repo

`Bibliografia/VII. Enfermedades Infecciosas/` trae **32 PDF**, la carpeta más grande del
repositorio, ya ordenados en subcarpetas que calcan los cuatro grupos del temario: 8 en
"Infecciones frecuentes por sistema", 3 en "Huésped inmunocomprometido", 3 en "Principios
generales" y 18 en "Infecciones tropicales, zoonosis y parasitosis". **Los 32 se abrieron para
leer su portada**, y ninguno miente en el nombre (a diferencia de los dos de Reumatología).

Hay además **tres fuentes de este bloque guardadas en otras carpetas**, y conviene anotarlas
porque un `find` dentro de la carpeta de Infectología no las encuentra:

| Fuente | Dónde vive | Para qué ítem |
|---|---|---|
| `EBJIS-2023-SANJO-septic-arthritis-guideline.pdf` | VIII. Reumatología / Artropatías inflamatorias | artritis séptica (ítem 4) |
| `Freifeld-et-al-2011-IDSA-neutropenic-fever-guideline.pdf` | VI. Hematología y Oncología / Oncología general | neutropenia febril (ítem 9) |
| `Kalogeropoulos-et-al-2022-ocular-toxoplasmosis.pdf` | XI. Ambulatoria / Oftalmología | toxoplasmosis ocular (ítem 18) |

## Los 19 módulos propuestos, para los 20 ítems

| # | Módulo | Ítems del temario | Fuente principal (y dónde está) |
|---|---|---|---|
| 121 | Endocarditis infecciosa | Endocarditis infecciosa | **ESC 2023** (Delgado, *Eur Heart J*, 95 págs) |
| 122 | VIH/SIDA e infecciones oportunistas | VIH/SIDA e infecciones oportunistas | **HHS 2026** de antirretrovirales + **NIH/CDC/HIVMA-IDSA 2024** de oportunistas |
| 123 | Infecciones de transmisión sexual | ITS (sífilis, uretritis) | **CDC 2021** (Workowski, *MMWR Recomm Rep* 70(4)) |
| 124 | Infecciones de piel y tejidos blandos | Piel y tejidos blandos | **IDSA 2014** (Stevens, *Clin Infect Dis* 59(2):e10) |
| 125 | Infecciones del tracto urinario | ITU | **IDSA/ESCMID 2011** (Gupta), cistitis y pielonefritis NO complicadas en la mujer |
| 126 | Infecciones osteoarticulares | Infecciones osteoarticulares | **IDSA 2015** de osteomielitis vertebral (Berbari) + **EBJIS/SANJO 2023** de artritis séptica |
| 127 | Infecciones por herpesvirus | Herpesvirus (HSV, zóster, mononucleosis) | Cohen 2013 del zóster (*NEJM*) + Luzuriaga 2010 de la mononucleosis (*NEJM*) |
| 128 | Infecciones en el neutropénico y el trasplantado | Neutropénico y trasplantado | **IDSA 2011** de neutropenia febril (Freifeld) + Tomblyn 2009 del trasplante hematopoyético |
| 129 | Vacunación en el adulto | Vacunación en el adulto | **CDC/ACIP 2025**, calendario del adulto |
| 130 | Enfermedades transmitidas por vectores | Dengue, paludismo, leishmaniasis | **WHO 2025** de arbovirosis + **WHO 2024** de malaria + **PAHO 2022** de leishmaniasis en las Américas |
| 131 | Zoonosis y bacterianas clásicas | Brucelosis, tifoidea, leptospirosis, tétanos | Qureshi 2024 (brucelosis) + Meiring 2023 (*Nat Rev Dis Primers*, tifoidea) + Lee 2026 (leptospirosis) + Sudarshan 2025 (*Lancet Infect Dis*, tétanos) |
| 132 | Parasitosis intestinales y tisulares | Amibiasis, giardiasis, helmintiasis, cisticercosis, triquinosis | Haque 2003 (*NEJM*, amibiasis) + **WHO 2017** de helmintos + **IDSA/ASTMH 2018** de neurocisticercosis (White) + Mitic 2026 (triquinosis) |
| 133 | Micosis endémicas y oportunistas | Histoplasmosis, coccidioidomicosis, criptococosis, neumocistosis | **IDSA 2016** de coccidioidomicosis (Galgiani) + **IDSA 2025** de histoplasmosis (Arnold) + la guía de oportunistas del 122 para criptococosis (cap. H) y neumocistosis (cap. Y) |
| 134 | Candidosis mucocutánea e invasiva | Candidosis | **IDSA 2016** (Pappas) |
| 135 | Citomegalovirus y toxoplasmosis | Citomegalovirus + Toxoplasmosis | Griffiths-Reeves 2021 (CMV) + Daher 2021 (toxoplasmosis) + Kalogeropoulos 2022 (ocular) + la guía de oportunistas |
| 136 | Lepra | Lepra | **WHO 2018** de diagnóstico, tratamiento y prevención |
| 137 | Shigelosis y diarreas bacterianas invasivas | Shigelosis y otras diarreas invasivas | Williams-Berkley 2018, revisión sistemática del tratamiento de la disentería |
| 138 | Micosis superficiales | Tiña, pitiriasis versicolor, onicomicosis | Leung 2020, revisión de **tinea corporis** solamente |
| 139 | Uso racional de antimicrobianos y resistencia | Uso racional y resistencia | **IDSA 2024** de gramnegativos resistentes (Tamma) + WHO 2026, plan de acción |

**CMV y toxoplasmosis van juntos en el 135 y no sueltos**, porque clínicamente son la misma
escena (reactivación en el inmunodeprimido, las dos con capítulo propio en la guía de
oportunistas) y porque sus fuentes individuales son delgadas: un módulo por cada una nacería
anémico y repetiría el cribado. Si prefieres respetar el temario a la letra, se separan y son 20
módulos; los dos ítems pueden apuntar al 135 igual, como ya hacen varios de Dermatología.

## Solape con los 106 temas construidos

Medido sobre las **1441 fichas** del repo, normalizando tildes en los dos lados y con límites de
palabra. (La primera pasada no los puso y dio 1391 menciones de "VIH" en 102 temas: `sida` casa
dentro de **nece-sida-d**, `tina ` dentro de **crea-tina**, y `hansen` dentro del signo de
Asboe-Hansen. Con límites quedan 259 en 34 temas, que ya es creíble. Cualquier barrido de este
tipo sin `\b` sobre-reporta.)

**17 de los 20 ítems no tienen ni una ficha en ningún tema.** Los tres que sí, y que hay que
enlazar en vez de repetir:

| Ya existe | Dónde | Qué debe hacer el módulo nuevo |
|---|---|---|
| Encefalitis herpética | `meningoencefalitis-infecciosa`: 1 ficha | El 127 va al herpes simple cutáneo y mucoso, al zóster y a la mononucleosis; la encefalitis se enlaza |
| Kaposi y lesión violácea en VIH | `cancer-cutaneo-no-melanoma`: 2 fichas | El 122 va al VIH como enfermedad (TARV, recuentos, oportunistas); las dos fichas dermatológicas se enlazan |
| Neutropenia febril | `alteraciones-serie-blanca` (2 fichas), `anemia-aplasica` (1), `cancer-cutaneo-no-melanoma` (el inmunodeprimido y el trasplantado) | **Este ítem está casi cubierto.** El 128 aporta el trasplantado (Tomblyn) y la profilaxis, y enlaza las cuatro fichas en vez de reescribirlas |

Lo contrario también importa, y es el argumento del bloque: **estas entidades aparecen sin parar
en los temas ya hechos y el residente no tiene a dónde ir**. VIH se menciona **259 veces en 34
temas**, la vacunación **194 veces en 32**, el herpes **101 en 22**, la endocarditis **26 en 7**.
Y donde el hueco es total: **"parasitosis" tiene CERO menciones en los 106 temas**, y las
zoonosis clásicas 3, la lepra 2, la toxoplasmosis 4 y las diarreas invasivas 7. El bloque
tropical no es que esté mal cubierto: no existe.

## Lo que FALTA, y es la parte accionable

Los 32 PDF cubren 16 de los 19 módulos de punta a punta. Lo que sigue son los huecos reales,
comprobados abriendo la carpeta y no suponiendo:

### 1. Tres módulos nacerían con el campo `criterios_dx` o el tratamiento sin fuente

- **138, micosis superficiales.** La única fuente es la revisión de Leung 2020 y cubre **tinea
  corporis**, no la pitiriasis versicolor ni la onicomicosis, que son dos de los tres nombres del
  ítem. Es el hueco más claro del bloque. Falta una guía de dermatofitosis y onicomicosis.
- **139, uso racional de antimicrobianos.** Tamma 2024 es excelente para **tratar** gramnegativos
  resistentes, y el documento de la OMS es un plan de acción de política sanitaria, no clínica.
  **No hay ninguna guía de "antimicrobial stewardship"** (la de IDSA/SHEA), que es justo la mitad
  del ítem: desescalada, duración, cultivos antes del antibiótico. Mismo patrón que el hallazgo de
  Reumatología: la fuente es del género equivocado para el campo.
- **137, diarreas invasivas.** Williams-Berkley 2018 es una revisión sistemática buena, pero
  publicada en *Paediatrics and International Child Health* y orientada a la disentería infantil.
  Para un módulo de medicina interna falta una guía de adultos (la IDSA 2017 de diarrea
  infecciosa no está en la carpeta).

### 2. Dos fuentes cubren solo una parte de su enfermedad

- **133, histoplasmosis.** La IDSA 2025 de Arnold es una **actualización parcial**: su título dice
  "Treatment of Asymptomatic Histoplasma Pulmonary Nodules and Mild or Moderate Acute Pulmonary
  Histoplasmosis". La histoplasmosis diseminada y grave, que es la que importa en el VIH, no está
  ahí; la cubre la guía de oportunistas del 122, que le dedica su capítulo O. Hay que citar cada parte a su fuente, no la
  actualización entera.
- **135, CMV.** Griffiths-Reeves 2021 es de **patogenia**, no de manejo. Sirve para
  `fisiopatologia`, no para `tx_farmacologico`. El CMV del paciente con VIH lo cubre la guía de
  oportunistas en su capítulo K, y la toxoplasmosis cerebral tiene capítulo propio; el CMV del trasplantado de órgano sólido no lo cubre nada en el repo.

### 3. Dos ítems quedan cubiertos solo en su mitad no complicada

- **125, ITU.** Gupta es explícitamente de cistitis y pielonefritis **no complicadas en la mujer**.
  La ITU complicada, la asociada a catéter y la del varón no están. El módulo puede nacer
  declarando ese límite en la cabecera, como hizo `glomerulopatias` con las figuras de la KDIGO.
- **126, osteoarticulares.** Berbari cubre la osteomielitis vertebral y EBJIS/SANJO la artritis
  séptica; la **infección de prótesis articular** no la cubre ninguna de las dos.

## Estado

**121, endocarditis infecciosa: CONSTRUIDO el 3/11/2026.** `topics/endocarditis-infecciosa/`,
40 preguntas, 32 fichas de memoria, 11 fichas de contenido, 5 calculadoras y 2 figuras, con la
ESC 2023 como fuente de casi todo y **cero huecos** en la regla mínima de citas (`ATRIB_TOTAL_MINIMO`
pasa de 1988 a 2021). Tres cosas que conviene saber antes de escribir el siguiente módulo:

- la bibliografía quedó en **tres** fuentes, no en una, pero las otras dos se usan en un solo sitio
  cada una y solo donde se leyó el pasaje: los **Duke-ISCVID 2023** (Fowler, *Clin Infect Dis*
  77(4):518-526) para la escala que compara los dos juegos de criterios de 2023, y la **ESC/EACTS
  2021 de valvulopatía** para la reoperación de la fuga paravalvular (I C). Esa segunda remite
  expresamente el manejo de la endocarditis a la guía de endocarditis, así que colgarle algo más
  habría sido el defecto de `urticaria` otra vez;
- del Duke-ISCVID **no hay texto completo abierto**: PMC10681650 devuelve el resumen sin cuerpo. Lo
  que sostiene es exactamente lo que dice ese resumen (inspección intraoperatoria como criterio
  mayor nuevo, lista ampliada de microorganismos típicos y retirada de los requisitos de separación
  temporal y venopunción distinta para los hemocultivos), y eso está escrito en la cabecera del
  `content.js`;
- la ficha de la endocarditis **derecha** no se rige por la cuadrícula de la izquierda: el umbral
  de vegetación es de 20 mm y las indicaciones quirúrgicas son otras tres. La calculadora del
  momento de la cirugía lo dice en el propio formulario en vez de esconderlo en el resultado.

**122, VIH e infecciones oportunistas: CONSTRUIDO el 29/11/2026.** `topics/vih-oportunistas/`,
40 entradas de quiz, 32 fichas de memoria, 14 fichas de contenido (5 de la infección y su
tratamiento, 8 oportunistas y el síndrome de reconstitución inmune), 5 calculadoras y 2 figuras, con
**cero huecos** en la regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 2168 a 2210) y la suite en
3108/3108. Antes de tocarlo o de escribir el 133 y el 135:

- las dos guías **no tienen cláusula anti-IA** (comprobado el 29/11);
- cada capítulo de la guía de oportunistas tiene su propia fecha y por eso lleva su propia
  referencia: **criptococo se actualizó en julio de 2021** y **LMP en octubre de 2022**, aunque los
  dos se revisaron en enero de 2024;
- **ninguna de las dos guías define SIDA** (remiten a la definición de vigilancia de los CDC, que no
  está en el repo), así que el tema usa "VIH avanzado", definido en una nota del apartado de
  COVID-19 del capítulo de vacunas;
- discrepancia dentro de la guía: para reiniciar el fluconazol, el capítulo de criptococo dice CD4
  <=100 y la Tabla 3 dice <100. Se usa <=100 y la calculadora lo dice en pantalla;
- fuera a propósito: embarazo (guía perinatal), PrEP (solo se nombran sus cuatro opciones),
  tratamiento de la hepatitis C y las micosis endémicas;
- **el 133 y el 135 deben enlazar, no repetir**: la neumocistosis, la criptococosis, la
  toxoplasmosis encefálica y el CMV del paciente con VIH ya tienen ficha aquí.

**Repaso del 122 (4 dic 2026).** Se cotejaron los 29 apartados que habían quedado sin cita: 19 se
reescribieron con su pasaje o se citaron, y **10 siguen sin fuente a propósito** porque la guía no
dice nada de eso (los criterios de UCI de ocho fichas, la neuroimagen de la criptococosis y el
diferencial del complejo avium). Ninguna de las dos guías fija criterios de ingreso en UCI, y el
tema ahora lo dice en la sección de seguimiento. El repaso de **grados** contra las guías encontró
dos mal puestos que la relectura frase por frase había dejado pasar: la claritromicina de más de
1 g al día es (AI), no (AII); y «centrarse en prevención y comorbilidades» **no tiene grado** (es la
última viñeta de la caja, justo detrás de una (AII)).

**129, vacunación en el adulto: CONSTRUIDO el 6/12/2026.** `topics/vacunacion-adulto/`, 36
entradas de quiz (4 en cascada), 32 fichas de memoria, 16 fichas de contenido, 8 escalas y 4
calculadoras (neumococo según lo recibido, tétanos en heridas, VSR, validez de una dosis), con el
**esquema CDC/ACIP 2025** como fuente única salvo la inmunoglobulina antitetánica (Sudarshan 2025,
*Lancet Infect Dis*). Cubre además "Vacunación y medicina preventiva del adulto" de Ambulatoria.
**Límite declarado en la definición del tema**: es el esquema de Estados Unidos; las marcas y la
disponibilidad cambian en México y el resto de Latinoamérica. Fuera porque el esquema no las
trae: las vacunas propias del viajero (fiebre amarilla, tifoidea, rabia, encefalitis japonesa); del
viajero sí están las indicaciones que el esquema da para hepatitis A, triple viral y meningococo.

**123, infecciones de transmisión sexual: CONSTRUIDO el 13/12/2026.** `topics/infecciones-transmision-sexual/`,
40 entradas de quiz (4 en cascada), 32 fichas de memoria, 15 fichas de contenido en cuatro grupos
(enfoque y prevención, sífilis, uretritis y cervicitis, úlceras y complicaciones altas), 4 escalas y
2 calculadoras (etapa de la sífilis con su pauta, y respuesta serológica tras tratarla), con **cero
huecos** en la regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 2867 a 2902) y la suite en
3897/3897. Fuentes: la **CDC 2021** (Workowski, en el repo, texto extraído en `txt/`) para todo, y la
**CDC 2024 de doxiciclina posexposición** (Bachmann, *MMWR Recomm Rep* 73(2), abierta en PMC11166373)
solo para su ficha, porque la de 2021 pedía más estudios. Antes de tocarlo:

- **fuera a propósito**, porque la guía los trata en capítulos propios y el ítem es "sífilis y
  uretritis": sífilis congénita, vaginitis (vaginosis, tricomoniasis de la mujer, candidiasis), VPH,
  hepatitis, proctitis y violencia sexual. El herpes y la enfermedad pélvica entran solo como parte
  del diagnóstico diferencial de la úlcera y como complicaciones altas; **el 127 (herpesvirus) debe
  enlazar la ficha de úlceras, no repetirla**;
- con VIH, la respuesta serológica inadecuada se juzga **al mismo plazo** que sin VIH (12 meses en
  primaria y secundaria), y la guía añade aparte que a los 24 meses sin bajada puede considerarse
  punción lumbar y retratamiento. Una primera versión de la calculadora alargaba el plazo a 24 meses
  con VIH: se corrigió leyendo la pág. 48;
- la guía de 2024 de laboratorio de sífilis (Papp, *MMWR Recomm Rep* 73(1), PMC10849099) está
  abierta y no se usó: sería la fuente para ampliar el algoritmo inverso si hiciera falta.

**124, infecciones de piel y tejidos blandos: CONSTRUIDO el 13/12/2026.** `topics/infecciones-piel-tejidos-blandos/`,
40 entradas de quiz (4 en cascada), 32 fichas de memoria, 12 fichas de contenido en cuatro grupos (la
primera decisión, superficiales, necrosantes y del músculo, situaciones especiales), 4 escalas y 3
calculadoras (gravedad con el empírico, sitio quirúrgico y mordeduras), con **cero huecos** en la
regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 2902 a 2930) y la suite en 3923/3923. Fuentes: la
**IDSA 2014** (Stevens, en el repo, texto extraído en `txt/`, figuras 1 y 2 vistas en la página) para
todo, y dos ensayos con placebo posteriores, **Talan 2016** (*N Engl J Med* 374:823, PMC4851110) y
**Daum 2017** (*N Engl J Med* 376:2545, PMC6886470), leídos en su resumen y citados solo en el absceso
drenado, porque corrigen la frase de la guía de que el antibiótico no mejora la curación. Antes de tocarlo:

- **la guía se contradice en tres sitios** y el header de `content.js` dice cómo se resolvió cada uno:
  la cifra baja de leucocitos del SIRS ("<400", errata de 4000), dónde cae el SIRS (la rec. 6 lo hace
  purulenta moderada y la rec. 14 no purulenta grave; se respeta cada una en su tipo, y en la no
  purulenta la calculadora toma dos o más signos como SIRS, y lo dice en pantalla) y la temperatura
  del sitio quirúrgico (38 °C en la figura 2, 38,5 °C en la rec. 23; manda la recomendación);
- **fuera a propósito**: ántrax cutáneo, muermo, peste, tularemia, angiomatosis bacilar y
  erisipeloide (capítulos propios, exóticos aquí), las micosis de la neutropenia persistente y las
  dosis pediátricas. El **pie diabético** vive en `diabetes-mellitus` y la definición lo remite allí;
  la ficha del inmunodeprimido da solo lo que la guía de piel añade, así que **el 128 debe enlazarla**;
- el motor **no pinta citas en `factores_riesgo`** (`listFieldHTML` no recibe citas), en este tema ni
  en ninguno: las citas de ese campo están en `compCites` pero el lector no las ve.

## Por dónde seguir

El 121 ya está. Se eligió **por cuatro razones** que siguen valiendo como criterio para el
siguiente: la guía está en el
repo, es **de 2023 y completa** (95 páginas con recomendaciones graduadas, que es lo que permite
escribir `criterios_dx` citando el grado), es un tema clásico de medicina interna que la app
menciona **26 veces en 7 temas sin poder abrirlo**, y es el único módulo del bloque que puede
nacer cumpliendo la regla mínima de citas sin depender de ninguna fuente que no esté.

Después, por orden de fuente disponible y de rendimiento:

1. ~~**123 (ITS)**~~ (hecho el 13/12/2026), ~~**124 (piel y blandos)**~~ (hecho el 13/12/2026), **134 (candidosis)**: guías completas, de una sola fuente, sin
   huecos declarados. Son los más rápidos. El 134 debe enlazar la ficha de candidiasis
   mucocutánea del 122.
2. **130, 131, 132, 136**: el bloque tropical, que es donde la app está literalmente vacía, y
   donde cada enfermedad del ítem tiene su propia fuente (una por enfermedad, cuatro en el 131).
3. **125 y 126**, declarando el límite en la cabecera.
4. **128**, que es sobre todo enlazar las cuatro fichas que ya existen y añadir el trasplantado.
5. ~~**129**~~ (hecho el 6/12/2026), el calendario del adulto, que es un módulo de tablas más que de fichas.

**Dejar para cuando haya fuente**: el 138 (micosis superficiales), el 139 (uso racional) y el 137
(diarreas invasivas). Escribirlos hoy obligaría a citar una fuente que no cubre lo que el campo
dice, que es exactamente el defecto de `urticaria` que se corrigió el 1 de noviembre.
