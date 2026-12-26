# Infectología: plan de fuentes

> **Estado al 24/12/2026: bloque completo.** Los cuatro que faltaban ya están publicados: 127 (`7fadbf6`), 139 (`46dc3f1`),
> 137 (`f99881e`) y 138 (`81a0288`), con fuentes abiertas de PMC que se listan en cada `content.js`. Lo que sigue es el plan original.

Bloque **X del temario, 20 ítems**. Cuando se escribió este plan había 0 construidos; hoy van 13
(121, 122, 123, 124, 125, 126, 128, 129, 130, 131, 132, 134 y 136, ver Estado). Este documento es el paso previo a escribir:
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
| 125 | Infecciones del tracto urinario | ITU | **IDSA/ESCMID 2011** (Gupta), cistitis y pielonefritis NO complicadas en la mujer; construido con Kang 2018, Tamma 2024, Kwok 2022, APSIC 2023 y Smaill 2019 para la parte complicada (ver Estado) |
| 126 | Infecciones osteoarticulares | Infecciones osteoarticulares | **IDSA 2015** de osteomielitis vertebral (Berbari) + **EBJIS/SANJO 2023** de artritis séptica; construido con IWGDF 2023, EBJIS 2021, Izakovicova 2019, Li 2018 y el consenso de fractura para el pie diabético, la prótesis y la fractura (ver Estado) |
| 127 | Infecciones por herpesvirus | Herpesvirus (HSV, zóster, mononucleosis) | Cohen 2013 del zóster (*NEJM*) + Luzuriaga 2010 de la mononucleosis (*NEJM*) |
| 128 | Infecciones en el neutropénico y el trasplantado | Neutropénico y trasplantado | **IDSA 2011** de neutropenia febril (Freifeld) + Tomblyn 2009 del trasplante hematopoyético; construido además con Dadwal 2021 (ASTCT, aspergilosis), Piñana 2024 (GETH-TC, CMV con letermovir), Dulek 2019 (AST, neumonía en el órgano sólido) y Guenette 2019 (ver Estado) |
| 129 | Vacunación en el adulto | Vacunación en el adulto | **CDC/ACIP 2025**, calendario del adulto |
| 130 | Enfermedades transmitidas por vectores | Dengue, paludismo, leishmaniasis | **WHO 2025** de arbovirosis + **WHO 2024** de malaria + **PAHO 2022** de leishmaniasis en las Américas |
| 131 | Zoonosis y bacterianas clásicas | Brucelosis, tifoidea, leptospirosis, tétanos | Qureshi 2023 (brucelosis) + Meiring 2023 (*Nat Rev Dis Primers*, tifoidea) + Lee 2026 (leptospirosis) + Sudarshan 2025 (*Lancet Infect Dis*, tétanos) |
| 132 | Parasitosis intestinales y tisulares | Amibiasis, giardiasis, helmintiasis, cisticercosis, triquinosis | Haque 2003 (*NEJM*, amibiasis) + Hemphill 2019 y Lalle 2018 (giardiasis) + **WHO 2017** de helmintos + Czeresnia 2022 (Strongyloides) + **IDSA/ASTMH 2018** de neurocisticercosis (White) + Mitic 2026 (triquinosis) |
| 133 | Micosis endémicas y oportunistas | Histoplasmosis, coccidioidomicosis, criptococosis, neumocistosis | **IDSA 2016** de coccidioidomicosis (Galgiani) + Barros 2023 (histoplasmosis pulmonar, CC BY) + la guía de oportunistas (caps. O y F); criptococosis y neumocistosis remiten a las fichas del 122. La **IDSA 2025** de histoplasmosis quedó **fuera** por su cláusula contra el software (ver Estado) |
| 134 | Candidosis mucocutánea e invasiva | Candidosis | **IDSA 2016** (Pappas) |
| 135 | Citomegalovirus y toxoplasmosis | Citomegalovirus + Toxoplasmosis | Griffiths-Reeves 2021 (CMV) + Daher 2021 (toxoplasmosis) + Kalogeropoulos 2022 (ocular) + la guía de oportunistas |
| 136 | Lepra | Lepra | **WHO 2018** de diagnóstico, tratamiento y prevención, más Chen 2022, Froes Junior 2025 y Van Veen 2016 para las reacciones |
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
  actualización entera. **Resuelto el 20/12/2026 de otra manera**: la IDSA 2025 no se usó (su nota de derechos exige
  autorización para incorporarla a cualquier software) y la histoplasmosis entera la sostiene Barros 2023, abierta.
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

**El 139, uso racional de antimicrobianos y resistencia, está CONSTRUIDO (24/12/2026)**: `topics/uso-racional-antimicrobianos/`,
14 fichas en 4 grupos, 36 preguntas, 32 tarjetas, 5 calculadoras y 3 figuras. Suma 41 campos citados, sin huecos. Suite 4870/4870 antes de integrar.
Antes de tocarlo:
- El hueco de fuente se cerró con **Barlam 2016** (IDSA/SHEA, PMC5006285), **Mo 2025** (duraciones, PMC11775593), **Harvey 2023** (vía oral,
  PMC10335582 y PMC10058706), **Staicu 2020** (alergia a la penicilina, PMC8019188), **INVIFAR** (PMC7968647 y PMC12002462), Surviving Sepsis 2026 y Tamma 2024.
- PEN-FAST y PALACE quedaron fuera por la cláusula de JAMA. BALANCE se leyó solo en resumen.
- Aztreonam: INVIFAR 2024 dice que no está disponible en México. Si eso cambia, se corrige en la ficha de carbapenémicos, la calculadora y el quiz.
- Staicu no da cifra de reactividad cruzada con cefalosporinas: el tema tampoco.

**El 127, infecciones por herpesvirus, está CONSTRUIDO (24/12/2026)**: `topics/infecciones-herpesvirus/`, 14 fichas en 3 grupos,
36 preguntas, 32 tarjetas, 4 calculadoras (`zosterAntiviral`, `antiviralRinon`, `herpesSimpleEsquema`, `serologiaVEB`), 4 figuras,
cero huecos de citas (`ATRIB_TOTAL_MINIMO` 3685), suite 4814/4814. Antes de tocarlo:
- Cohen 2013 es anterior a la vacuna recombinante; esa parte sale de los CDC y coincide con `vacunacion-adulto`.
- Las fuentes discrepan en famciclovir (500 mg o 250 mg cada 8 horas), en el zóster oftálmico (oral o intravenoso) y en el zóster
  localizado del inmunodeprimido. El encabezado de `content.js` dice qué se eligió y por qué.
- De Paor 2016 y Chi 2015 (Cochrane) solo se leyeron en resumen.
- Los números opcionales de una calculadora necesitan `required: false`, o el motor no deja calcular con un signo de alarma solo.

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

**134, candidosis mucocutánea e invasiva: CONSTRUIDO el 13/12/2026.** `topics/candidosis/`, 40 entradas
de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la candiduria), 14 fichas de contenido
en cuatro grupos (candidemia y candidiasis invasiva, focos profundos, Candida que casi nunca se trata,
mucosas), 5 escalas y 3 calculadoras (`candidemia`, `empiricoUci`, `candiduria`), con **cero huecos** en
la regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 2930 a 2966) y la suite en 3949/3949. Fuentes: la
**IDSA 2016** (Pappas, en el repo, sin cláusula de minería, 140 recomendaciones leídas) para todo, y el
capítulo de candidiasis mucocutánea de la **guía de oportunistas en el VIH de 2024**, también en el repo,
solo donde Pappas calla: el aspecto de la candidiasis oral y esofágica, su diagnóstico (leucoplasia
vellosa, endoscopia definitiva), la endoscopia si no responde en 7 días, las ITS en el diferencial de la
vaginitis y el embarazo en las mucosas. Antes de tocarlo:

- **la guía se contradice en dos sitios** y el header de `content.js` dice cómo se resolvió: la ventana
  de niveles de voriconazol (1 a 5,5 mg/L en la monitorización, 2 a 5 µg/mL en el ojo; se escribe 2 a 5
  solo en la ficha del ojo) y los corticoides de la hepatoesplénica (1 a 2 semanas en la rec. 27,
  "several weeks" en la evidencia; manda la recomendación);
- **fuera a propósito**: la candidiasis neonatal, las dosis pediátricas, la candidiasis cutánea (Pappas
  no la trata) y los antifúngicos nuevos que la guía del VIH añade para la vulvovaginal recurrente. La
  candidiasis de las mucosas de la persona con VIH tiene su ficha en `vih-oportunistas`, y la definición
  y la ficha orofaríngea remiten a ella con texto (no es un enlace) en lugar de repetirla;
- **la guía es de 2016**: no trae un manejo propio de las especies multirresistentes que hoy se buscan
  aparte; el tema no lo inventa;
- en la UCI la calculadora no fija cuántos factores de riesgo hacen falta, porque la guía no lo fija, y
  lo dice en pantalla. La frase de que la colonización sola no basta sale del texto ("Empiric therapy
  based solely on colonization with Candida species appears inadequate").

**130, enfermedades transmitidas por vectores: CONSTRUIDO el 13/12/2026.** `topics/enfermedades-transmitidas-vectores/`,
40 entradas de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la fiebre del viajero que
vuelve de África), 13 fichas en tres grupos (dengue y otras arbovirosis, paludismo, leishmaniasis), 6
escalas y 4 calculadoras (`dengue`, `paludismo`, `curaRadical`, `leishmaniasis`), con **cero huecos** en
la regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 2966 a 3005). Fuentes, las cuatro en el repo y con
licencia CC BY-NC-SA 3.0 IGO o abiertas, sin cláusula de minería: la **guía de arbovirosis de la OMS 2025**
(16 recomendaciones leídas), las **guías de paludismo de la OMS del 30/11/2024**, la **guía de la OPS 2022**
de leishmaniasis en las Américas y el capítulo de leishmaniasis de la **guía de oportunistas en el VIH
2024**, que se usa solo para la clínica, el diagnóstico y la persona con VIH. Antes de tocarlo:

- **la OPS 2022 no trata el diagnóstico** ("This guideline does not address diagnosis or follow-up"): por
  eso el diagnóstico de la leishmaniasis sale de la guía del VIH, y las fichas lo dicen cuando la frase de
  esa guía está escrita para la persona con VIH;
- **límites declarados en el header de `content.js`**: la OMS no da volúmenes de líquidos para el dengue
  (remite a los algoritmos de la OPS, que no están en el repo), remite a la definición de dengue grave de
  2009 sin reproducirla, y el texto de paludismo leído no da el intervalo entre dosis de artesunato ni la
  dosis de la tafenoquina. Nada de eso se escribe;
- **las dos guías discrepan en la profilaxis secundaria** de la visceral con VIH (OPS: CD4 menor de 350;
  guía del VIH: menor de 200). Se escribe el de la OPS, por ser la de las Américas, y la guía del VIH solo
  para cuándo suspenderla;
- **fuera a propósito**: las dosis pediátricas, la leishmaniasis cutánea pediátrica, la quimioprofilaxis
  del viajero y la quimioprevención estacional y perenne del niño.

**131, zoonosis y bacterianas clásicas: CONSTRUIDO el 14/12/2026.** `topics/zoonosis-bacterianas-clasicas/`,
40 entradas de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la brucelosis con espondilitis),
12 fichas en cuatro grupos de tres (brucelosis, fiebre tifoidea, leptospirosis, tétanos), 6 escalas y 4
calculadoras (`brucelosis`, `tifoidea`, `leptospirosis`, `tetanos`), con **cero huecos** en la regla mínima de
citas (`ATRIB_TOTAL_MINIMO` pasa de 3005 a 3041). Ninguna fuente es una guía: son revisiones (Qureshi 2023, Ann
Med, CC BY; Meiring 2023, Primer de Nat Rev Dis Primers; Lee 2026, Lancet Infect Dis; Sudarshan 2025, Lancet
Infect Dis), las cuatro en el repo, más tres abiertas que se leyeron fuera: el **consenso de Ioannina 2007**
(PLoS Med, PMC2222927) para los esquemas de la brucelosis, el **ensayo de McClain 1984** (resumen en PubMed)
para la dosis de doxiciclina de la leptospirosis y **Duong 2020** (Am J Trop Med Hyg, PMC7008337) para los
grados III y IV de Ablett y los criterios de disautonomía. Antes de tocarlo:

- **tres dosis de las fuentes no se usan**, y el header de `content.js` dice por qué: la tabla 4 de Qureshi
  imprime para la doxiciclina "500 mg every six hours" (es la dosis de la tetraciclina); la tabla 2 de Lee da
  la doxiciclina como "200 mg loading dose followed by 100 mg/day", que no coincide con el ensayo que cita
  (100 mg cada 12 horas, que es lo que se escribe), y da "IV Dexamethasone 200 mg OD" en las complicaciones
  pulmonares, sin ensayo a mano para comprobarlo;
- **Meiring y Sudarshan no dan dosis de antibiótico**: la fiebre tifoidea se escribe sin dosis (la calculadora
  elige el fármaco por resistencia, región y gravedad, y lo dice) y el tétanos sin la del metronidazol ni la
  de la penicilina. La tabla 2 de Ioannina es una imagen ilegible, así que no se escriben sus grados;
- **ninguna fuente define los grados I y II de Ablett**, y el tema no los escribe;
- **fuera a propósito**: las dosis pediátricas de la brucelosis (el niño menor de 8 años sale de la
  calculadora remitido a pediatría), la profilaxis tras la exposición a Brucella (la fila de Qureshi no se
  sostiene en su texto) y la profilaxis de las heridas para el tétanos, que ya calcula el tema de vacunación
  del adulto (`vac-tetanos-herida`) y aquí solo se remite a él.

**132, parasitosis intestinales y tisulares: CONSTRUIDO el 15/12/2026.** `topics/parasitosis-intestinales-tisulares/`,
40 entradas de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la neurocisticercosis parenquimatosa con
quistes viables), 14 fichas en cinco grupos (amibiasis, giardiasis, helmintos intestinales, neurocisticercosis,
triquinosis), 7 escalas y 4 calculadoras (`neurocisticercosis`, `triquinosis`, `strongyloides`, `amibiasis`), con
**cero huecos** en la regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 3041 a 3083). Siete fuentes, una por
enfermedad salvo la giardiasis: Haque 2003 (NEJM, en el repo, uso personal, sin cláusula contra la IA: se cita, no se
copia), Hemphill 2019 (Pathogens, CC BY, PMC6789772), Lalle y Hanevik 2018 (Infect Drug Resist, PMC6207226), la guía de
geohelmintos de la **OMS 2017** (CC BY-NC-SA, en el repo), Czeresnia y Weiss 2022 (Lung, PMC8994069), la guía
**IDSA/ASTMH 2018** de neurocisticercosis (White, CC BY, en el repo; la única con grados GRADE, que se escriben tal
cual) y Mitic 2026 (PLoS Negl Trop Dis, CC BY, en el repo). Antes de tocarlo:

- **tres dosis no se escriben**, y el header de `content.js` dice por qué: el tinidazol de la tabla 2 de Haque (su
  fuente, la Medical Letter de 2002, no se pudo leer) y el metronidazol de la giardiasis, porque Hemphill y Lalle dan
  dosis distintas (la de Hemphill es la de la amibiasis);
- **las dosis de la triquinosis** (albendazol, mebendazol, prednisona) las toma Mitic de la guía FAO/OMS/OIE de 2007,
  que no se pudo leer: se escriben, y la calculadora remite al formulario local;
- **la OMS 2017 se contradice** en las cifras por especie (tricocéfalo y uncinarias cambian de sitio entre el resumen
  y el fondo): solo se usa la de áscaris, que coincide en los dos;
- la dosis del corticoide en la neurocisticercosis "has not been defined" en White: se dan las de los ensayos
  (dexametasona 0,1 mg/kg/día o 6 a 8 mg al día) diciendo que son eso;
- **fuera a propósito, sin ficha propia**: la teniasis intestinal, la esquistosomiasis, la hidatidosis, la toxocariasis, la
  oxiuriasis y la criptosporidiosis, que el ítem no nombra.

**136, lepra: CONSTRUIDO el 16/12/2026.** `topics/lepra/`, 40 entradas de quiz (4 en cascada), 32 fichas de memoria, un
caso de 5 pasos (la lepra paucibacilar, de la mancha anestésica a la rifampicina en dosis única para el hijo), 8 fichas
en tres grupos (enfermedad de Hansen, reacciones y daño neural, tratamiento difícil), 7 escalas y 3 calculadoras
(`lepraPqt`, `reaccionLepra`, `rifampicinaContactos`), con **cero huecos** en la regla mínima de citas
(`ATRIB_TOTAL_MINIMO` pasa de 3083 a 3107). Cuatro fuentes: la guía de la **OMS 2018** (CC BY-NC-SA, en el repo, la única
con grados GRADE), Chen 2022 (J Trop Med, CC BY, PMC9273393), Froes Junior 2025 (Rev Inst Med Trop Sao Paulo, CC BY,
PMC12591272) y el **resumen** de Van Veen 2016 (Cochrane, PMC8520738, sin texto completo). Antes de tocarlo:

- **la guía de la OMS no trata las reacciones**: el corticoide de la tipo 1, la profilaxis de Strongyloides y la
  talidomida de la tipo 2 vienen de Froes Junior, que los toma del protocolo brasileño; la dosis del corticoide y de la
  pentoxifilina en la tipo 2 no la da nadie, y la pantalla lo dice;
- **Froes Junior contradice a la OMS dos veces** y esas frases no se usan: atribuye a la OMS "a uniform six-month
  regimen" (son 6 meses la PB y 12 la MB) y define la PB con un solo tronco nervioso (es la clasificación brasileña);
- **las dosis pediátricas de Chen no coinciden con las tablas 3 y 5 de la OMS** (su clofazimina de 6 mg/kg al mes y su
  rifampicina profiláctica de 25 mg/kg): se usan solo las de la OMS;
- la sensibilidad de la PCR y de la serología de la tabla 2 de Chen son los **intervalos de confianza** de las cifras
  resumen (75,3 % y 63,8 %): se escriben las cifras resumen;
- la tabla 5 de la OMS deja sin fila al niño de 2 a 5 años con 20 kg o más: la calculadora lo dice en vez de inventar;
- el redondeo de la prednisona a múltiplos de 5 mg es del tema, no de la fuente, y se declara en pantalla;
- **fuera, declarado en el header**: el grado de discapacidad de la OMS (0, 1, 2), que ninguna fuente abierta define
  (una búsqueda en PubMed dio 0), la rehabilitación y la cirugía de las secuelas.

**125, infecciones del tracto urinario: CONSTRUIDO el 16/12/2026.** `topics/infecciones-tracto-urinario/`, 40 entradas
de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la ITU recurrente en la mujer, de la definición a la
profilaxis poscoital), 9 fichas en tres grupos (ITU no complicada; ITU complicada; bacteriuria, sonda y recurrencias),
7 escalas y 3 calculadoras (`cistitisEmpirica`, `pielonefritisItu`, `bacteriuriaAsintomatica`), con **cero huecos** en la
regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 3107 a 3134). El límite que señalaba el punto 3 de arriba se cerró
buscando fuentes para la mitad complicada: Gupta 2011 (IDSA/ESCMID, en el repo), **Kang 2018** (guía coreana de la ITU
comunitaria, Infect Chemother, PMC5895837, sin cláusula contra la IA: bacteriuria asintomática, obstrucción, enfisematosa
y prostatitis aguda), **Tamma 2024** (guía IDSA de gramnegativos resistentes, doi 10.1093/cid/ciae403, en el repo),
**Kwok 2022** (guía de guías de la ITU recurrente, BJU Int, PMC9790742), **APSIC 2023** (Ling, ITU asociada a sonda, Antimicrob Resist
Infect Control, PMC10227961) y el **resumen** de Smaill 2019 (Cochrane, bacteriuria en el embarazo, PMC6953361). Antes de tocarlo:

- **tres fuentes se excluyeron por cláusula contra la IA o la minería de texto**: la guía IDSA 2025 de la ITU complicada,
  la guía AUA 2026 de litiasis y, por prudencia, la IDSA 2019 de bacteriuria asintomática. No se usó nada de ellas;
- **Gupta es de 2011 y solo de la mujer**; las cifras de resistencia de Kang son coreanas (su urocultivo en toda cistitis
  es por eso, y la pantalla lo dice);
- **no hay esquema para la embarazada**: Smaill dice que tratar la bacteriuria sirve, no con qué; la ficha y las
  calculadoras remiten a la guía obstétrica;
- **no hay dosis de la profilaxis de la ITU recurrente**: Kwok compara guías y no las da;
- la dosis de fosfomicina de Tamma para la prostatitis viene de la crónica: no se escribe para la aguda;
- **fuera, declarado en el header**: la ITU pediátrica, la candiduria y la prostatitis crónica.

**126, infecciones osteoarticulares: CONSTRUIDO el 19/12/2026.** `topics/infecciones-osteoarticulares/`, 40 entradas
de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la infección crónica de una prótesis de cadera, del
aflojamiento temprano a las 12 semanas de antibiótico), 9 fichas en cuatro grupos (osteomielitis vertebral, pie
diabético, infección de prótesis articular, infección relacionada con fractura), 7 escalas y 3 calculadoras
(`osteomielitisVertebral`, `ebjisProtesis`, `estrategiaProtesis`), con **cero huecos** en la regla mínima de citas
(`ATRIB_TOTAL_MINIMO` pasa de 3134 a 3161). El límite que señalaba el punto 3 de arriba (la prótesis sin fuente) se
cerró así: Berbari 2015 (IDSA, en el repo, leída entera), Schaper 2024 (guía práctica IWGDF 2023, en el repo),
**McNally 2021** (definición EBJIS, Bone Joint J, PMC7954183), **Izakovicova 2019** (EFORT Open Rev, PMC6667982),
**Li 2018** (Hip Pelvis, PMC6123506, de su tabla 3 salen las dosis por germen), **Metsemakers 2020** (principios de la
infección relacionada con fractura, PMC7351827) y **Depypere 2020** (su antibiótico, PMC6903362), más los **resúmenes**
de los ensayos de Bernard 2015, DATIPO 2021, OVIVA 2019, Tone 2015 y Gariani 2021. Antes de tocarlo:

- **la guía IWGDF/IDSA 2023 de la infección del pie (Senneville) no se leyó**: no está en PMC y su sitio solo da PDF,
  que no se descargó. La duración en el pie diabético sale de los ensayos de Tone y Gariani, y la ficha lo dice;
- **las figuras y tablas que son imágenes no se usaron**: la figura 1 de la EBJIS (los criterios salen del texto), las
  tablas de antibióticos de Izakovicova y la tabla 1 de dosis de Depypere (sus dosis son las del texto);
- la tabla 2 de Li usa la definición anterior de la infección protésica (2000 leucocitos/µL, 70 %): manda la EBJIS;
- la artritis séptica nativa, la artrocentesis y la artritis tuberculosa ya estaban en el 110
  (`osteoartritis-artritis-septica`) y aquí solo se remite a ellas;
- **fuera, declarado en el header**: la osteomielitis hematógena de huesos largos en el niño, la infección de implantes
  espinales y las dosis antituberculosas y antifúngicas.

**128, infecciones en el neutropénico y el trasplantado: CONSTRUIDO el 20/12/2026.**
`topics/infecciones-neutropenico-trasplantado/`, 40 entradas de quiz (4 en cascada), 32 fichas de memoria, un caso de 5
pasos (la bacteriemia por catéter tras un autólogo, de la vancomicina al retiro y las 4 a 6 semanas), 10 fichas en tres
grupos (neutropenia febril, trasplante hematopoyético, órgano sólido), 8 escalas y 3 calculadoras (`mascc`,
`rutaNeutropeniaFebril`, `cateterNeutropenico`), con **cero huecos** en la regla mínima de citas (`ATRIB_TOTAL_MINIMO`
pasa de 3161 a 3191). Mapea también el ítem de Oncología "Neutropenia febril". El plan decía "sobre todo enlazar": se
cambió porque la ficha de `alteraciones-serie-blanca` es breve y la app no tenía MASCC, ni el bajo riesgo oral, ni el
catéter, ni la fiebre persistente; las otras fichas (serie blanca, anemia aplásica, piel del inmunodeprimido, cáncer de
piel del trasplantado, candidemia) se enlazan desde la definición y el seguimiento. Fuentes: Freifeld 2011 y Tomblyn 2009
(en el repo, leídas), **Dadwal 2021** (ASTCT serie 2, PMC9088165), **Piñana 2024** (GETH-TC, PMC11385272), **Dulek 2019**
(AST, PMC7162188) y **Guenette 2019** (PMC7127653). Antes de tocarlo:

- Tomblyn es anterior al letermovir: la profilaxis de CMV sale del GETH-TC, que **no da la dosis del letermovir**, y la
  pantalla tampoco;
- Dadwal corrige a Freifeld: la piperacilina-tazobactam ya no da falsos positivos del galactomanano;
- el órgano sólido se apoya en una guía sin dosis (Dulek) y una revisión (Guenette); las guías AST 2019 de CMV,
  Pneumocystis, vacunas y hongos no están en PMC, así que **no hay duraciones de profilaxis de CMV por órgano**;
- las figuras de Dulek y Guenette (incluida la línea de tiempo) son imágenes y no se usaron;
- **fuera, declarado en el header**: la neutropenia febril pediátrica, el CAR-T y el tratamiento de la tuberculosis.

**133, micosis endémicas y oportunistas: CONSTRUIDO el 20/12/2026.** `topics/micosis-endemicas-oportunistas/`, 40
entradas de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (la meningitis coccidioidal, de la IgG en LCR a
la derivación y el azol de por vida), 11 fichas en tres grupos (5 de histoplasmosis, 4 de coccidioidomicosis, 2 de
coccidioidomicosis en huéspedes especiales), 5 escalas y 3 calculadoras (`cocciPrimaria`, `histoplasmosisTratamiento`,
`micosisVihSuspender`), con **cero huecos** en la regla mínima de citas (`ATRIB_TOTAL_MINIMO` pasa de 3191 a 3224).
Fuentes: **Galgiani 2016** (IDSA, en el repo, leída entera), **Barros 2023** (*J Fungi*, PMC9964986, CC BY 4.0) y los
capítulos O (histoplasmosis) y F (coccidioidomicosis) de la guía de oportunistas. Antes de tocarlo:

- **la IDSA 2025 de histoplasmosis (Arnold) está en el repo y NO se usó**: su nota exige autorización escrita de la IDSA
  para "incorporate the guidelines into any product, including ... clinical decision support software", el mismo motivo
  por el que el 125 dejó fuera la IDSA 2025 de ITU complicada. Galgiani 2016 y Pappas 2016 no tienen esa cláusula;
- criptococosis y neumocistosis **no tienen ficha aquí**: el 122 ya tiene "Criptococosis meníngea" (con la criptococosis
  fuera del SNC y la antigenemia aislada) y "Neumonía por Pneumocystis"; este tema remite con texto;
- Barros se contradice en la diseminada leve a moderada (tabla: 6 a 12 semanas; texto: al menos 1 año): manda el texto,
  que coincide con la guía de oportunistas. Y en la edad de la mediastinitis fibrosante (20 a 40 en el texto, 20 a 30 en
  la tabla 4): manda el texto;
- antirretroviral en la coccidioidomicosis: la IDSA 2016 no lo retrasa (rec. 52); la guía de oportunistas considera
  diferirlo 4 a 6 semanas con CD4 menor de 100 y enfermedad diseminada o del SNC (BIII). En el VIH manda la de
  oportunistas;
- la rec. 30 de Galgiani (anfotericina B en la enfermedad muy grave) está en el apartado del trasplante; la guía no tiene
  una recomendación propia para la neumonía muy grave del inmunocompetente, y la calculadora lo dice en vez de suplirla;
- **fuera, declarado en el header**: la dosis neonatal de fluconazol, la exposición en el laboratorio, la criptococosis y
  la neumocistosis fuera del VIH, la blastomicosis y la paracoccidioidomicosis.

**135, citomegalovirus y toxoplasmosis: CONSTRUIDO el 20/12/2026.** `topics/citomegalovirus-toxoplasmosis/`, 40
entradas de quiz (4 en cascada), 32 fichas de memoria, un caso de 5 pasos (el trasplante cardiaco con doble discordancia
D+/R− para CMV y Toxoplasma, de la profilaxis al valganciclovir ajustado y la toxoplasmosis diseminada), 7 fichas en tres
grupos (3 de CMV en el órgano sólido, 1 de CMV en el embarazo, 3 de toxoplasmosis), 6 escalas y 3 calculadoras
(`cmvPrevencionTos`, `ganciclovirRenal`, `toxoEmbarazo`), con **cero huecos** en la regla mínima de citas
(`ATRIB_TOTAL_MINIMO` pasa de 3224 a 3245). Suite 4187/4187. **El plan de la tabla de arriba cambió**: la fuente de
manejo del CMV no es la guía de oportunistas sino el **cuarto consenso internacional de CMV en el órgano sólido**
(Kotton 2025, *Transplantation*, doi 10.1097/TP.0000000000005374), y se añadieron el consenso europeo del CMV congénito
(Leruez-Ville 2024, ECCI, PMC10999471, CC BY), las recomendaciones francesas de toxoplasmosis materna y congénita (Peyron
2019, PMC6470622, CC BY) y el registro europeo de toxoplasmosis en el trasplante (Robert-Gangneux 2018, *Emerg Infect
Dis*, dominio público). Griffiths-Reeves 2021 solo sostiene patogenia, epidemiología y pronóstico. Antes de tocarlo:

- **la guía de oportunistas no se usó**: el CMV y la encefalitis toxoplásmica del VIH ya son fichas del 122, y este tema
  remite a ellas con texto; el CMV del hematopoyético y la prevención de Toxoplasma en el alogénico remiten al 128;
- conflictos resueltos: en el embarazo manda Peyron sobre Kalogeropoulos; la profilaxis secundaria del CMV dura 8 a 12
  semanas (Kotton dice también 1 a 3 meses en otro apartado); las cifras de transmisión por trimestre de Daher no se usan
  porque Peyron trae la tabla 1 con PCR;
- **límites declarados**: no hay guía abierta de tratamiento de la toxoplasmosis del trasplante (Dunay 2018 no se pudo
  leer por ninguna vía, y el CAPTCHA de PMC no se salta), así que esa ficha remite las dosis a la encefalitis del 122; no
  hay dosis de maribavir en las fuentes; la toxoplasmosis aguda del inmunocompetente no tiene ficha propia porque ninguna
  fuente trata su manejo;
- la calculadora de toxoplasmosis declara su convención de trimestres (menos de 14, 14 a 27, 28 o más), que la guía no
  define, y dice que la guía no da pauta para el segundo trimestre sin amniocentesis en vez de inventarla.

## Por dónde seguir

El 121 ya está. Se eligió **por cuatro razones** que siguen valiendo como criterio para el
siguiente: la guía está en el
repo, es **de 2023 y completa** (95 páginas con recomendaciones graduadas, que es lo que permite
escribir `criterios_dx` citando el grado), es un tema clásico de medicina interna que la app
menciona **26 veces en 7 temas sin poder abrirlo**, y es el único módulo del bloque que puede
nacer cumpliendo la regla mínima de citas sin depender de ninguna fuente que no esté.

Después, por orden de fuente disponible y de rendimiento:

1. ~~**123 (ITS)**~~ (hecho el 13/12/2026), ~~**124 (piel y blandos)**~~ (hecho el 13/12/2026), ~~**134 (candidosis)**~~ (hecho el 13/12/2026, remite a
   la ficha de candidiasis mucocutánea del 122): guías completas, de una sola fuente, sin
   huecos declarados. Eran los más rápidos.
2. ~~**130**~~ (hecho el 13/12/2026), ~~**131**~~ (hecho el 14/12/2026), ~~**132**~~ (hecho el 15/12/2026), ~~**136**~~ (hecho el 16/12/2026): el bloque tropical, que es donde la app está literalmente vacía, y
   donde cada enfermedad del ítem tiene su propia fuente (una por enfermedad, cuatro en el 131).
   Para el 136: la guía de la OMS 2018 no trata las reacciones leprosas; la revisión Cochrane abierta sobre ellas es
   Van Veen 2016 (PMC8520738, doi 10.1002/14651858.CD005491.pub3).
3. ~~**125**~~ (hecho el 16/12/2026) y ~~**126**~~ (hecho el 19/12/2026), declarando el límite en la cabecera.
4. ~~**128**~~ (hecho el 20/12/2026; al final no solo enlaza: profundiza la neutropenia febril, ver Estado).
5. ~~**129**~~ (hecho el 6/12/2026), el calendario del adulto, que es un módulo de tablas más que de fichas.
6. ~~**133**~~ (hecho el 20/12/2026, sin la IDSA 2025 de histoplasmosis) y ~~**135**~~ (hecho el 20/12/2026, con el
   consenso de Kotton 2025 para el CMV del órgano sólido). Solo quedan los tres que esperan fuente.

**Dejar para cuando haya fuente**: el 138 (micosis superficiales), el 139 (uso racional) y el 137
(diarreas invasivas). Escribirlos hoy obligaría a citar una fuente que no cubre lo que el campo
dice, que es exactamente el defecto de `urticaria` que se corrigió el 1 de noviembre.
