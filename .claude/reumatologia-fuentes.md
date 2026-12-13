# Reumatología e Inmunología Clínica: plan de fuentes

Bloque **XI del temario, 16 items, 0 construidos**. Es, con Infectología, uno de los dos únicos
bloques enteros en cero. Este documento es el paso previo a escribir: qué módulos se hacen, qué
fuente sostiene cada uno, qué solapa con lo que ya existe y **qué falta por conseguir**.

Sigue el patrón que funcionó en Dermatología (13 items → 9 módulos, fuentes antes de escribir).

## Lo que ya hay en el repo

`Bibliografia/VIII. Reumatología e Inmunología Clínica/` trae **18 PDF**, ya ordenados en
subcarpetas que calcan los cuatro grupos del temario. Las referencias de abajo están **leídas del
PDF**, no deducidas del nombre del archivo, porque dos no coinciden:

- `Del Galdo-et-al-2025-...` se titula **"2023 update"** y se publicó en 2025;
- `Fanouriakis-et-al-2024-...` se titula **"2023 update"** y se publicó en 2024
  (*Ann Rheum Dis* 2024;83:15-29).

Citar cualquiera de los dos como "EULAR 2023" a secas induce a error. En `bibliografia[]` va el año
de publicación y el título tal como lo escribe la revista, que es lo que permite encontrarlo.

## Los 13 módulos propuestos

| # | Módulo | Items del temario | Fuente principal (en el repo) |
|---|---|---|---|
| 107 | Artritis reumatoide | Artritis reumatoide | Smolen 2023 EULAR (*Ann Rheum Dis* 2023;82:3-18) + Fraenkel 2021 ACR (*Arthritis Care Res*). **Hecho el 13 dic 2026** (`artritis-reumatoide`, 12 fichas, 14 campos citados, dos calculadoras: criterios ACR/EULAR 2010 y remisión booleana). La tabla de 2010 se reconstruyó sin el artículo de Aletaha (cerrado, solo el resumen): definiciones de Neogi 2010 fase 2 (PMC3077961) y puntos completos de la tabla 1 de Sakellariou 2013 (PMC3577909). Rendimiento con SAVE (PMC3711367) y Kennish 2012 (PMC3488748); seronegativa con ARCTIC (Nordberg 2018, solo resumen). Las dos guías discrepan en los glucocorticoides y el tema lo dice |
| 108 | Espondiloartritis | Espondiloartritis | Ramiro 2022 ASAS-EULAR axSpA, "2022 update" (*Ann Rheum Dis* 2023;82:19-34; leída entera el 13 dic 2026: 15 recomendaciones, ASDAS ≥2,1 tras ≥2 AINE en 4 semanas, continuar si ASDAS mejora ≥1,1 a las 12 semanas, anti-TNF monoclonal si uveítis recurrente o EII, IL-17i si psoriasis y contraindicado en EII activa, reducir tras ≥6 meses de remisión). **Hecho el 13 dic 2026** (`espondiloartritis`, 12 fichas, 12 campos citados, tres calculadoras: criterios ASAS 2009, dolor lumbar inflamatorio ASAS y requisitos para biológico o JAKi con el ASDAS ya calculado). Los criterios ASAS se reconstruyeron sin los artículos de Rudwaleit (cerrados, solo resúmenes): rasgos en la tabla 1 de Hamilton 2015 (PMC4687290), definición de sacroiliitis en RM y especificidad por brazo en Dubreuil 2017 (PMC5810943); cortes ASDAS de Chen 2022 (PMC9149077). **La fórmula del ASDAS no está en el tema**: sus coeficientes no aparecen en ninguna fuente abierta, así que la calculadora pide el valor ya calculado. Quitado al revisar contra las fuentes: el posparto como causa del edema óseo y la fibromialgia cumpliendo el brazo clínico (Dubreuil solo dice cambios degenerativos y sanos), y el fracaso de IL-6, abatacept y rituximab (la ASAS-EULAR 2022 no lo dice). Sin fuente: criterios ASAS de espondiloartritis periférica, dosis de biológicos, cribado de tuberculosis |
| 109 | Gota y enfermedad por depósito de cristales | Gota y cristales | FitzGerald 2020 ACR gota (35 pp) + criterios ACR/EULAR 2015 de gota (PMC4602275) y 2023 de CPPD (PMC10529191); tratamiento de la CPPD solo con el resumen de la EULAR 2011. **Hecho el 10 dic 2026** (`gota-cristales`) |
| 110 | Osteoartritis y artritis séptica | Osteoartritis y artritis séptica + **Artrocentesis** (bloque de procedimientos) | Bannuru 2019 OARSI (rodilla, cadera y poliarticular) + EBJIS/SANJO 2023 (*J Bone Joint Infect* 2023;8:29-37) + Katz 2021 *JAMA* (diagnóstico, PMC8225295, leída entera) + Thomsen 2006 *N Engl J Med* (artrocentesis, en `XIV/Procedimientos`). **Hecho el 12 dic 2026** (`osteoartritis-artritis-septica`, 12 fichas, 21 campos citados). Sin fuente: criterios ACR de la osteoartritis, mano/hombro/columna, epidemiología y microbiología de la artritis séptica del adulto |
| 111 | Lupus eritematoso sistémico | Lupus + **Lupus y embarazo** (bloque XV) | Fanouriakis 2024 EULAR, "2023 update". **Hecho el 5 dic 2026** |
| 112 | Esclerosis sistémica, conectivopatías y Raynaud | Esclerosis sistémica y otras conectivopatías + **Raynaud** | Del Galdo 2025 EULAR, "2023 update" + Wigley-Flavahan 2016 (*N Engl J Med* 2016;375:556) + criterios ACR/EULAR 2013 (van den Hoogen, PMC3930146). **Hecho el 12 dic 2026** (`esclerosis-sistemica`, 10 fichas, 21 campos citados; mapea los dos ítems del temario). Sin fuente para la enfermedad mixta ni la conectivopatía indiferenciada |
| 113 | Vasculitis sistémicas | Vasculitis sistémicas | Chung 2021 ACR/VF ANCA + Maz 2021 ACR/VF arteritis de células gigantes y Takayasu + KDIGO 2021 glomerulares (cap. 9 ANCA y 2.5-2.8 IgA). **Hecho el 10 dic 2026** (`vasculitis-sistemicas`, 11 fichas, 33 campos citados) |
| 114 | Síndrome antifosfolípido y Sjögren | Antifosfolípido y Sjögren | Tektonidou 2019 EULAR (*Ann Rheum Dis* 2019;78:1296-304) + Ramos-Casals 2020 EULAR (*Ann Rheum Dis* 2020;79:3-18) + criterios ACR/EULAR 2016 del Sjögren (Shiboski, PMC5650478). **Hecho el 12 dic 2026** (`antifosfolipido-sjogren`, 11 fichas, 32 campos citados; una ficha se llama "Síndrome antifosfolípido", lo que arregla el buscador) |
| 115 | Miopatías inflamatorias | Polimiositis y dermatomiositis | Lundberg 2017 EULAR/ACR, criterios de clasificación (en el repo, leídos enteros; fórmula de probabilidad comprobada en la página renderizada). **Hecho el 13 dic 2026** (`miopatias-inflamatorias`, 13 fichas en tres grupos, 21 campos citados, calculadoras `miositis2017` y `cancerMiositis`). El hueco del tratamiento se cubrió con fuentes abiertas en PMC: guía de la BSR 2022 (Oldroyd, PMC9398208), guía IMACS 2023 de cribado de cáncer (PMC10834225), guía de la BSR 2026 de intersticial asociada a enfermedades autoinmunes (PMC13773556) y la revisión de anticuerpos de Halilu 2022 (PMC9524809). Sin fuente: dosis de inmunosupresores e inmunoglobulina, ritmo de descenso del glucocorticoide, tratamiento de los cuerpos de inclusión y de la miopatía necrotizante |
| 116 | Lumbalgia, hernia de disco y canal estrecho | Lumbalgia + Hernia de disco + Canal estrecho lumbar | Qaseem 2017 ACP lumbalgia + Katz 2022 *JAMA* (estenosis de canal). **Ojo** (12 dic 2026): Qaseem es solo de tratamiento, excluye el diagnóstico y se declara caducado 5 años después de publicado. **Hecho el 12 dic 2026** (`lumbalgia-hernia-canal-estrecho`, 12 fichas, 12 campos citados, mapea los tres ítems) con tres fuentes abiertas leídas enteras en PMC: Downie 2013 *BMJ* (señales de alarma, PMC3898572), Kögl 2024 *Dtsch Arztebl* (hernia y paresia, PMC11465477) y Liu 2023 *BMJ* (cirugía frente a conservador, PMC10498296). Chenot 2017 (guía alemana) y Buchbinder 2013 *CMAJ* están en PMC sin texto completo. Sin fuente: sensibilidad del Lasègue, reflejos por raíz |
| 117 | Fibromialgia y reumatismos de partes blandas | Fibromialgia + **Bursitis y tendinitis** | Macfarlane 2017 EULAR fibromialgia (en el repo, leída entera). **Hecho el 13 dic 2026** (`fibromialgia-partes-blandas`, 12 fichas en tres grupos, 13 campos citados, calculadora `fibromialgia2016` con WPI, SSS y PSD). Criterios de 2016 de Wolfe 2019 (PMC12320112), Wolfe y Rasker 2021 (PMC8716007) y Fitzcharles 2012 (PMC3489797, las 19 áreas). Bursitis y tendinitis, con fuentes abiertas en PMC: trocánter mayor de Pianka 2021 (PMC8182177), tendinopatía de Challoumas 2020 (PMC7886058) y bursitis olecraniana séptica de Beyde 2022 (PMC8766900). La agrupación de las cinco regiones no tiene fuente abierta, así que la calculadora pregunta directamente si el dolor es generalizado. Sin fuente: epicondilitis, hombro y De Quervain como fichas propias, bursitis prerrotuliana, dosis y duración del antibiótico |
| 118 | Fiebre de origen desconocido | Fiebre de origen desconocido | Haidar-Singh 2022 + Wright-Auwaerter 2020 (*Open Forum Infect Dis*, PMC7237822, leída entera) + tres metaanálisis de Wright 2022 (PMC9017373, PMC9394765, PMC9164007; solo los resúmenes). **Hecho el 12 dic 2026** (`fiebre-origen-desconocido`, 11 fichas, 23 campos citados, calculadoras de Durack y Street y de la figura 1 de Haidar) |

**Raynaud va dentro del 112 y no suelto**, porque clínicamente es la puerta de entrada a la
conectivopatía (capilaroscopia, anticuerpos, cribado de hipertensión pulmonar) y su única fuente es
una revisión de 10 páginas: un tema propio quedaría anémico y repetiría el cribado. Si prefieres
respetar la estructura del temario literalmente, se separa y son 14 módulos; el item del temario
puede apuntar al 112 igual, como ya hacen varios de Dermatología.

## Solape con los 106 temas construidos

Medido sobre las **1384 fichas** del repo, normalizando tildes en los dos lados. (La primera versión
de este barrido buscaba `antifosfolip` sin tilde, daba 0 en `coagulacion-trombofilias` y me hizo
concluir que faltaba el síndrome antifosfolípido. Falso: el tema lo cubre, escrito
"antifosfolípido". Después de acentuar 83 489 palabras, cualquier grep sin tildes sub-reporta.)

**13 de los 16 items no tienen ni una ficha en ningún tema.** Los tres que sí, y que hay que
enlazar en vez de repetir:

| Ya existe | Dónde | Qué debe hacer el módulo nuevo |
|---|---|---|
| Artritis psoriásica | `psoriasis`: 2 fichas, incluida la calculadora de cribado | El 108 va a espondiloartritis axial, criterios ASAS e imagen; el cribado se enlaza |
| Arteritis de células gigantes | `cefaleas`: 1 ficha | El 113 va a la clasificación, la biopsia y el tratamiento; la cefalea se enlaza |
| Miopatías inflamatorias | `ela-miopatias`: 2 fichas (clasificación, y inflamatorias y tóxicas) | El 115 va a autoanticuerpos, cribado de intersticial y de neoplasia, y tratamiento; el enfoque de la debilidad y la CK se enlazan |
| Síndrome antifosfolípido | `coagulacion-trombofilias`: dentro de "Trombofilias hereditarias y adquiridas", con los tres anticuerpos de Sydney | El 114 va al síndrome como enfermedad: obstétrico, catastrófico, criterios; la trombofilia se enlaza |

Y un detalle de buscabilidad que conviene arreglar al construir el 114: el buscador global indexa
los **nombres de ficha**, y ninguna ficha se llama "síndrome antifosfolípido", así que hoy un
residente que lo busque no encuentra nada aunque el contenido esté.

Lo contrario también importa: estas enfermedades aparecen sin parar como diagnóstico diferencial en
los temas ya hechos (artritis reumatoide en 17 temas, lupus en 18, vasculitis en 35, gota en 37) y
el residente no tiene a dónde ir. Eso es el argumento del bloque.

## Lo que FALTA, y es la parte accionable

### 1. Los criterios de clasificación no están en las guías de manejo

Comprobado abriendo los PDF y contando menciones: las guías de **AR, gota y ANCA no mencionan** los
criterios de clasificación, y la de **lupus los menciona pero no los reproduce**. Son guías de
*tratamiento*. Y `criterios_dx` es uno de los tres campos que la regla mínima de citas obliga a
atribuir, así que sin estos papers el módulo nace con hueco.

Sondeado en PubMed con el filtro `"pubmed pmc"[sb]` (el filtro `"open access"` no existe y devuelve
0 sin avisar):

| Criterios | Estado |
|---|---|
| **Lupus EULAR/ACR 2019** (Aringer) | **ABIERTO**: *Arthritis Rheumatol* 2019;71(9):1400-12, PMC6827566, doi 10.1002/art.40930 |
| **Gota ACR/EULAR 2015** (Neogi) | **ABIERTO**: los 4 resultados pasan el filtro de PMC |
| **AR ACR/EULAR 2010** (Aletaha) | **NO abierto**. Ni *Ann Rheum Dis* 2010;69:1580-8 (doi 10.1136/ard.2010.138461) ni la gemela de *Arthritis Rheum*. Solo el informe metodológico de fase 2 (PMC3077961), que no trae la tabla |
| Esclerosis sistémica ACR/EULAR 2013 | **ABIERTO** (sondeado el 12 dic 2026): van den Hoogen, *Arthritis Rheum* 2013;65(11):2737-47, PMC3930146, tablas 1 y 2 completas |
| Sjögren ACR/EULAR 2016 | **ABIERTO** (sondeado el 12 dic 2026): Shiboski, *Arthritis Rheumatol* 2017;69(1):35-45, PMC5650478, tabla 3 completa con entrada y exclusiones |
| Antifosfolípido ACR/EULAR 2023 | **NO abierto** (comprobado el 12 dic 2026 con el conversor de PMC: los PMID 37635643 y 37640450 no están). Tampoco Sapporo/Sydney (Miyakis 2006). El tema 114 solo usa la regla que resume la EULAR 2019: "al menos un criterio clínico y uno de laboratorio" |
| Vasculitis ACR/EULAR 2022 (las cinco) | **NO abiertas** (sondeado el 10 dic 2026): los 11 artículos de Robson, Suppiah, Grayson y Ponte no tienen PMCID. El tema 113 no los reproduce y lo dice en pantalla; el diagnóstico descansa en KDIGO 9.1 y en la guía de Maz |
| axSpA ASAS (Rudwaleit) | **NO abierto** (sondeado el 12 dic 2026): PMID 19297344 sin PMCID; tampoco los de espondiloartritis periférica (PMID 20855279) |
| Miopatías inflamatorias EULAR/ACR 2017 (Lundberg) | **ABIERTO** (sondeado el 12 dic 2026): PMC5736307 y PMC5846474 |
| Fibromialgia ACR 2016 (Wolfe) | sin sondear; puede estar en Macfarlane 2017 |

Lo marcado "sin sondear" es eso y no "no existe": el sondeo de Dermatología falló en los cuatro
casos que se comprobaron, y la lección fue no dar por cerrada una ausencia.

### 2. Dos items sin fuente propia

- **Bursitis y tendinitis** (módulo 117): no hay nada en la carpeta; se cubrió el 13 dic 2026 con tres revisiones abiertas en PMC (Pianka 2021, Challoumas 2020, Beyde 2022).
- **Hernia de disco** (módulo 116): Qaseem 2017 cubre el dolor lumbar con componente radicular y
  Katz 2022 la estenosis, pero no hay una fuente dedicada a la hernia.

## Por dónde empezar

**Estado (5 dic 2026): el 111 está hecho**, `topics/lupus-eritematoso-sistemico/`, y cubre dos ítems:
"Lupus eritematoso sistémico" (bloque XI) y "Lupus eritematoso y embarazo" (bloque XV), porque la
ficha de embarazo sale entera de la EULAR 2017 de salud de la mujer (Andreoli). Cinco fuentes: la
EULAR 2024, los criterios EULAR/ACR 2019 (Aringer, leídos en PubMed Central; la regla de "al menos un
criterio clínico" está solo en la figura 2, que es imagen), el capítulo 10 de la KDIGO 2021, la
EULAR 2017 de salud de la mujer y la EULAR 2019 de SAF (Tektonidou). Existe una KDIGO 2024 de
nefritis lúpica que **no está en el repo**, y el tema lo dice en pantalla. Nace a cero huecos en la
regla mínima de citas (14 fichas, 40 campos). El SAF tiene ficha dentro del lupus, pero el ítem
"Síndrome antifosfolípido y síndrome de Sjögren" sigue esperando al 114: el SAF primario y los
criterios de Sydney (que viven en `coagulacion-trombofilias`) no se escribieron aquí. Tampoco el
lupus inducido por fármacos ni el lupus neonatal más allá del ecocardiograma fetal: no hay fuente.
El **112 (esclerosis sistémica y Raynaud)** se hizo el 12 dic 2026 con la EULAR 2023, la revisión de Wigley y los criterios de 2013; la EULAR es de tratamiento, así que la crisis renal no tiene definición ni criterios diagnósticos en el tema, y no hay fuente para el cribado de la HAP ni para la enfermedad mixta. El **114 (SAF y Sjögren)** se hizo el 12 dic 2026, con la EULAR 2019 de SAF, la EULAR 2020 del Sjögren y los criterios ACR/EULAR 2016 del Sjögren; la tabla de Sapporo y los criterios ACR/EULAR 2023 del SAF no se reproducen porque no son abiertos, y tampoco hay fuente para los criterios del SAF catastrófico ni para la tabla completa del ESSDAI. El **109 (gota)** y el **113 (vasculitis)** se hicieron el 10 dic 2026. En el 113 no hay fuente para la poliarteritis nodosa, Behçet, la crioglobulinemia ni las vasculitis de vaso único: si Walter consigue la guía ACR/VF 2021 de PAN u otra, va a `Bibliografia/` y se añade la ficha. El recambio plasmático se presenta con la ACR y la KDIGO lado a lado porque discrepan. La EULAR 2011 de CPPD (Zhang, partes I y II) y la EULAR 2018 de diagnóstico de gota (Richette) no son abiertas: si Walter las consigue, van a `Bibliografia/` y se completan las fichas de CPPD.

**El 111, lupus**, y por tres razones que se refuerzan: la guía de manejo está en el repo y es
reciente (2024), **sus criterios de clasificación son los únicos verificados como abiertos y con
tabla completa** (PMC6827566), y es la enfermedad que más aparece como diferencial sin tener tema
(18 temas la mencionan). Es el módulo que puede nacer cumpliendo la regla mínima de citas sin
esperar nada.

Después el **109 (gota)**, que también tiene criterios abiertos, y el **113 (vasculitis)**, que
tiene dos guías ACR completas.

El **107 (artritis reumatoide)**, pese a ser el más representativo del bloque, conviene dejarlo
para cuando haya cómo sostener `criterios_dx`: hoy habría que escribirlo citando la guía de manejo
para una tabla que esa guía no contiene, y eso es exactamente el defecto de `urticaria` que se
corrigió el 1 de noviembre.
