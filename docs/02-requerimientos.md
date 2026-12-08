> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [⬅️ 1. Planeación](01-planeacion.md) · [3. Modelo de Análisis ➡️](03-modelo-analisis.md)

# 2. Requerimientos

_Historial de revisiones, visión, RF/RNF, stakeholders, actores, reglas de negocio y Product Backlog_

## Contenido del módulo

- [Historial de revisiones:](secciones/02-requerimientos/historial-de-revisiones.md)
- [Visión del producto:](secciones/02-requerimientos/vision-del-producto.md)
- [Requerimientos de software:](secciones/02-requerimientos/requerimientos-de-software.md)
- [Definición de Stakeholders:](secciones/02-requerimientos/definicion-de-stakeholders.md)
- [Definición de actores:](secciones/02-requerimientos/definicion-de-actores.md)
- [Reglas del negocio:](secciones/02-requerimientos/reglas-del-negocio.md)
- [Gestión del proyecto:](secciones/02-requerimientos/gestion-del-proyecto.md)

---

## Historial de revisiones:

| Fecha | Version | Descripción | Autor(es) |
| --- | --- | --- | --- |
| 21/09/2026 | `<1.0>` | Formulación inicial del proyecto | Jose Antonio y Minerva |
| 22/09/2026 | `<1.1>` | Complementación de documentación y y creación de repositorio en GitHub | Jose Antonio,Saul e Iokebed |
|  | `<1.2>` |  |  |
|  |  |  |  |

## Visión del producto:

Para oyentes de música que buscan descubrir nuevos temas y ampliar su repertorio, que están cansados de las sugerencias repetitivas de los algoritmos tradicionales o no saben qué escuchar, FindMus es una aplicación web interactiva de recomendación musical que evalúa el gusto y estado de ánimo del usuario mediante un cuestionario corto para sugerirle canciones y playlists afines que expandan su experiencia sensorial.

A diferencia de un reproductor masivo complejo (como Spotify completo), nuestro producto ofrece un flujo ultraligero y directo: responder un quiz rápido, recibir un tema recomendado y la opción de explorar/escuchar una lista similar vía un reproductor embebido.

## Requerimientos de software:

### Requerimientos Funcionales (RF)

**RF-01: Cuestionario de Gustos Musicales (Quiz)**

El sistema debe presentar un cuestionario breve (3 a 5 preguntas) para recopilar preferencias del usuario (géneros principales, ritmo/energía, estado de ánimo y época preferida).

- ¿Qué textura sonora prefieres?
  - Analógica y cálida (vinilos, guitarras crudas).
  - Sintética y brillante (sintetizadores, baterías electrónicas, cajas de ritmos).
  - Distorsionada y cruda (rock pesado, bajo sucio).
  - Pulida y digital (beats, autotune, producción impecable).
- La banda sonora de tu vida sería:
  - 60’s: Beatles, Rolling Stones, Bob Dylan.
  - 70’s: Led Zeppelin, Pink Floyd, ABBA.
  - 80’s: Michael Jackson, Madonna, Queen.
  - 90’s: Nirvana, Oasis, Tupac.
  - 00’s: Coldplay, Eminem, Kanye West.
  - 10’s: Bad Bunny, Taylor Swift, Bruno Mars.
  - 20’s: Kendrick Lamar, Drake, Metro Boomin.
- ¿Qué valoras más en una canción?
  - Energía rebelde y contestataria.
  - Elegancia y sofisticación.
  - Fiesta y baile despreocupado.
  - Melancolía e introspección.
  - Innovación tecnológica y sonora.
- ¿Cómo descubres música nueva?
  - Algoritmos (Spotify, TikTok, Youtube).
  - Recomendación de amigos.
  - Radio tradicional.
  - Bandas sonoras de películas/series
  - Busco activamente en blogs, foros o la internet.
- ¿Qué música te produce rechazo absoluto?
  - Muy comercial/pop de radio.
  - Muy ruidosa o pesada.
  - Muy antigua o pasada de moda.
  - Muy electrónica o sin instrumentos reales.
  - Reggaeton o música de fiesta actual.

**RF-02: Generación de Recomendación Individual**

El sistema debe procesar las respuestas del quiz para seleccionar y mostrar una canción principal recomendada (título, artista, portada) que amplíe el espectro musical del usuario.

**RF-03: Expansión a Playlist Afín**

El sistema debe permitir al usuario expandir su recomendación individual mostrando una lista de reproducción (playlist) con temas similares o complementarios si es que así lo desea.

**RF-04: Reiniciar Quiz**

El sistema debe permitir al usuario reiniciar el cuestionario en cualquier momento para obtener una nueva recomendación con diferentes criterios.

**RF-05: Playlist histórica**

El sistema deberá conservar en el navegador del usuario las recomendaciones que le ha generado en total, brindando la opción de poder generar una playlist con todas estas recomendaciones previas.

### Requerimientos No Funcionales (RNF)

**RNF-01: Usabilidad y Simplicidad**

La interfaz web debe ser responsiva (adaptable a dispositivos móviles y de  escritorio) y permitir completar el quiz y obtener la recomendación en menos de 2 minutos.

**RNF-02: Rendimiento / Tiempo de Respuesta**

La generación de la recomendación desde que se envía el quiz hasta que se despliega en pantalla no debe exceder los 5 segundos.

**RNF-03: Mantenibilidad e Integración**

El sistema se conectará a la API pública de un proveedor de música (p. ej. Spotify Web API / Last.fm) consumiendo servicios en formato JSON.

**RFX-01: Protección de copyright.**

Asimismo, la aplicación deberá identificar y atribuir correctamente a los artistas, compositores, intérpretes y demás titulares de derechos cuando corresponda, evitando presentar contenido protegido como propiedad de la aplicación o de sus desarrolladores.

## Definición de Stakeholders:

- Usuarios Finales (Oyentes): Personas que buscan descubrir música de forma rápida sin configurar cuentas complejas.
- Equipo de Desarrollo (Us): Diseñadores y desarrolladores encargados de la implementación, despliegue y mantenimiento.
- Profesora / Evaluadores: Stakeholders académicos que validan que el sistema cumpla con la metodología de ingeniería de software.

## Definición de actores:

| Actor Externo | Funciones Principales |
| --- | --- |
| Usuario Visitante (Usuario Final) | Interactuar con la aplicación Web |
| Sistema de Streaming (Spotify, Apple Music,etc) | Proveer de un Catálogo musical |

![Diagrama de actores del sistema FindMus](images/image5.png)

## Reglas del negocio:

En FindMus, las decisiones responden a la naturaleza del producto, a las restricciones impuestas por los servicios externos que consume y a la relación que se busca establecer con el usuario. El quiz debe completarse en su totalidad para que el motor pueda calcular una recomendación válida; la playlist solo tiene sentido si existen suficientes canciones afines que la justifiquen; la reproducción depende de lo que el proveedor externo permita. Cada una de estas afirmaciones constituye una regla de negocio: una restricción o definición que estructura el comportamiento del sistema y que, por su carácter transversal, se referencia desde múltiples artefactos del proyecto.

Siguiendo el enfoque ágil propuesto por Ambler, las reglas se presentan en dos niveles de detalle: un resumen que permite una consulta rápida, y una ficha detallada para aquellas reglas cuya complejidad o impacto justifica una descripción ampliada.

| ID | REGLA DE NEGOCIO |
| --- | --- |
| RN101 | Un usuario visitante puede completar el quiz y obtener una recomendación sin autenticarse |
| RN102 | Todas las preguntas del quiz deben responderse para que el motor calcule una recomendación válida |
| RN103 | Cada ejecución del quiz produce exactamente una canción principal recomendada |
| RN104 | La playlist solo se genera si la API externa devuelve al menos 5 canciones afines a la semilla seleccionada |
| RN105 | La reproducción dentro de la aplicación se limita a las capacidades del widget embebido del proveedor externo |
| RN106 | Los datos capturados en el quiz no se persisten más allá de la sesión del navegador del usuario |
| RN107 | La playlist debe derivarse de la canción principal, utilizada como semilla |
| RN108 | Si la API externa no responde o devuelve un error, el sistema debe informar al usuario y ofrecer reintentar la operación |
| RN109 | Tabla de conversión de respuestas del quiz a etiquetas semilla (género, energía,época y mood ) |

**Reglas de negocio detalladas**

| Campo | Contenido |
| --- | --- |
| Nombre | Acceso de usuario visitante al quiz y a la recomendación |
| Identificador | RN101 |
| Descripción | Cualquier usuario puede acceder al cuestionario y obtener una recomendación de canción principal sin necesidad de registrarse ni iniciar sesión. La autentificación no es un requisito para ninguna funcionalidad de flujo principal de FindMus. Si en el futuro se incorporan funciones que requieran sesión (por ejemplo guardar playlist o historial), estas deberán residir en un módulo separado y no condicionar el flujo principal |
| Ejemplo | Un visitante entra por primera vez en FindMus, responde las preguntas del quiz y recibe su recomendación sin haber creado una cuenta ni haberse autenticado con ningún proveedor externo |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto sección “Reglas de Negocio” |
| Reglas relacionadas | RN106, HU-01 |
| Historial de revisiones | 21/09/2026 – v1.0 – Formulación inicial (José Antonio, Minerva)<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Completitud del quiz para el cálculo de la recomendación. |
| Identificador | RN102 |
| Descripción | El motor de recomendación solo puede ejecutarse cuando el usuario ha respondido la totalidad de las preguntas del cuestionario (entre 3 y 5, según la versión vigente). Si existe al menos una pregunta sin responder, el sistema debe impedir el envío, resaltar la pregunta faltante y solicitar su respuesta antes de continuar. Una vez registradas todas las respuestas, el sistema las procesa y calcula una recomendación. |
| Ejemplo | Si un usuario responde las preguntas 1, 2 y 3, pero deja la pregunta 4 ("¿Cómo descubres música nueva?") sin marcar, al presionar "Obtener recomendación" el sistema no genera la canción principal y muestra el mensaje "Falta responder la pregunta 4". |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN103, RN109, HU-01. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva)<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Generación de una única canción principal por ejecución del quiz. |
| Identificador | RN103 |
| Descripción | Cada vez que el usuario completa el cuestionario y solicita una recomendación, el sistema debe producir exactamente una canción principal. No se muestran múltiples opciones iniciales ni se deja la selección al azar del usuario: el motor calcula una sola sugerencia a partir de las etiquetas semilla derivadas de sus respuestas. |
| Ejemplo | Un usuario completa el quiz y recibe "Bohemian Rhapsody – Queen" como única recomendación principal, acompañada de los botones "Expandir Playlist" y "Repetir Quiz". No aparece una lista de tres o cinco canciones candidatas. |
| Fuente | RF-02 del documento base: "seleccionar y mostrar una canción principal recomendada". Inferencia directa del requerimiento funcional. |
| Reglas relacionadas | RN102, RN104, RN109, HU-02 |
| Historial de revisiones | 21/09/2026 — v1.0 — Derivada del RF-02 del documento base.<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Criterio mínimo para la expansión a playlist. |
| Identificador | RN104 |
| Descripción | Una recomendación individual solo podrá expandirse a una playlist si el servicio de la API externa retorna al menos 5 canciones afines a la semilla seleccionada. Si el número de canciones devueltas es menor, el sistema no genera la playlist y muestra un mensaje informativo al usuario. |
| Ejemplo | El usuario recibe como recomendación principal una canción del género "post-punk". Al pulsar "Expandir Playlist", la API devuelve solo 3 canciones similares; el sistema informa que no fue posible generar la playlist y sugiere reiniciar el quiz. |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN103, RN107, RN108, HU-03. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Reproducción supeditada al widget embebido. |
| Identificador | RN105 |
| Descripción | La reproducción de audio dentro de FindMus estará supeditada a los fragmentos permitidos por el widget embebido del proveedor externo (por ejemplo, previsualizaciones de 30 segundos, o el reproductor embed completo cuando el usuario ha iniciado sesión en dicho proveedor). FindMus no aloja ni distribuye archivos de audio propios. |
| Ejemplo | Un usuario sin sesión en Spotify escucha una previsualización de 30 segundos de la canción recomendada; un usuario con sesión iniciada puede escuchar el tema completo a través del mismo widget. |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN104, RN108, HU-04. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | No persistencia de respuestas del cuestionario. |
| Identificador | RN106 |
| Descripción | Las respuestas capturadas durante el quiz no se almacenan en ningún servidor ni en servicios de terceros más allá de la sesión del navegador del usuario. Al cerrar la pestaña o reiniciar el quiz, las respuestas previas se descartan. |
| Ejemplo | Un usuario completa el quiz, recibe su recomendación y cierra el navegador. Al volver a abrir FindMus, el cuestionario aparece vacío y no hay registro de sus respuestas anteriores. |
| Fuente | Política de privacidad del producto FindMus. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN101, HU-05. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | La playlist se deriva de la canción principal como semilla. |
| Identificador | RN107 |
| Descripción | La lista de reproducción expandida debe construirse tomando como referencia la canción principal recomendada, utilizada como semilla (seed) para consultar a la API externa. No es válido generar una playlist a partir de las respuestas crudas del quiz ni de una canción distinta a la recomendada. |
| Ejemplo | Si la recomendación principal es una canción de post-punk, la playlist se genera consultando a la API por temas similares a esa canción específica, no por el género o el mood declarados por el usuario en el quiz. |
| Fuente | RN-02 del documento base, que menciona explícitamente la "semilla (seed) seleccionada". Inferencia directa de la regla y del RF-03. |
| Reglas relacionadas | RN103, RN104, RN109, HU-03 |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Manejo de fallos en la comunicación con la API externa. |
| Identificador | RN108 |
| Descripción | Si la API externa de música no responde, devuelve un error o excede el tiempo de espera definido (3 segundos según RNF-02), el sistema debe informar al usuario mediante un mensaje claro y ofrecer la opción de reintentar la operación sin perder las respuestas del quiz. |
| Ejemplo | El usuario completa el quiz y presiona "Obtener recomendación". La API de Spotify devuelve un error 503; el sistema muestra "No pudimos conectar con el servicio de música. Intenta de nuevo" y conserva las respuestas seleccionadas. |
| Fuente | Requerimiento no funcional RNF-02 y RNF-03 del documento base del proyecto. |
| Reglas relacionadas | RN104, RN105, HU-02, HU-03. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Conversión de respuestas del quiz a etiquetas semilla. |
| Identificador | RN109 |
| Descripción | Cada opción de respuesta del cuestionario se asocia a una o más etiquetas de género, energía, época y estado de ánimo. La combinación de las etiquetas resultantes constituye la semilla que se envía al motor de recomendación y a la API externa. La tabla de conversión es única y se mantiene en un solo artefacto para evitar discrepancias. |
| Ejemplo | Si el usuario elige "Sintética y brillante", "80's" y "Fiesta y baile despreocupado", las etiquetas resultantes podrían ser: género = synth-pop, época = 1980s, energía = alta, mood = festivo. |
| Fuente | Definición del producto FindMus. Documento base del proyecto, secciones "Requerimientos funcionales" y "Reglas del negocio". |
| Reglas relacionadas | RN102, RN103, RN107, HU-01, HU-02. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

## Gestión del proyecto:

**Product Backlog**

El Product Backlog de FindMus se compone de cinco Historias de Usuario (HU) que concentran los requerimientos funcionales del sistema. Cada historia se redacta en el formato estándar Como… Quiero… Para… e incluye sus Criterios de Aceptación en formato Dado… Cuando… Entonces…, los cuales sirven como base para las pruebas de aceptación al cierre de cada Sprint.

**HU-01: Responder el Quiz de Gustos musicales**

**Redacción de Historia**

| Como ... | ... usuario visitante, |
| --- | --- |
| Quiero ... | ... responder un cuestionario breve de 3 a 5 preguntas, |
| Para ... | ... que la aplicación conozca mi estilo musical y estado de ánimo actual. |

**Criterios de aceptación:**

- Dado que el usuario ingresa a la vista del quiz, cuando selecciona las respuestas a las 4 preguntas (género, energía, época y mood) y presiona "Obtener Recomendación", entonces el sistema guarda las respuestas seleccionadas y procesa la búsqueda.
- Dado que el usuario no ha completado todas las preguntas, cuando intenta enviar el quiz, entonces el sistema le indica qué pregunta le falta por responder.

**HU-02: Recibiri cancion recomendada**

**Redacción de Historia**

| Como ... | usuario, |
| --- | --- |
| Quiero ... | ... ver una canción principal recomendada en pantalla tras completar el quiz, |
| Para ... | ... descubrir un tema musical que encaje con mis respuestas y expanda mi gusto. |

**Criterios de aceptación:**

- Dado que el sistema procesó las respuestas del quiz, cuando carga la vista de resultados, entonces muestra el título, artista, portada del álbum y el reproductor o preview de la canción principal.
- Dado que la recomendación se muestra correctamente, cuando el usuario la observa, entonces ve claramente un botón para "Expandir a Playlist" y otro para "Repetir Quiz".

**HU-03: Expandir recomendación a Playlist**

**Redacción de Historia**

| Como ... | usuario, |
| --- | --- |
| Quiero ... | ... dar clic en "Expandir experiencia" o "Ver Playlist", |
| Para ... | ... obtener una lista completa de canciones similares si la primera canción me gustó. |

**Criterios de Aceptación:**

- Dado que el usuario está viendo la canción recomendada, cuando hace clic en "Expandir Playlist", entonces el sistema despliega una lista de al menos 5 a 10 canciones similares con sus respectivos datos (portada, título, artista y enlace o reproductor).
- Dado que el servicio externo no retorna suficientes canciones afines, cuando el usuario intenta expandir la recomendación, entonces el sistema muestra un mensaje informativo indicando que no fue posible generar la playlist.

**HU-04: Escuchar Muestra de Audio (Reproductor Embebido)**

**Redacción de Historia**

| Como ... | usuario, |
| --- | --- |
| Quiero ... | ... poder escuchar un fragmento o la canción completa dentro de la página, |
| Para ... | ... no tener que abandonar la aplicación para juzgar si la música me gusta. |

**Criterios de Aceptación:**

- Dado que el usuario está en la vista de canción o playlist recomendada, cuando interactúa con el reproductor embebido (por ejemplo, Spotify Embed Widget), entonces la música se reproduce directamente en la web.

**HU-05: Reiniciar Cuestionario**

**Redacción de Historia**

| Como ... | usuario, |
| --- | --- |
| Quiero ... | ... un botón para volver a hacer el quiz en cualquier momento, |
| Para ... | ... probar diferentes combinaciones y obtener recomendaciones distintas. |

**Criterios de Aceptación:**

- Dado que el usuario está en cualquier vista de resultado, cuando presiona "Reiniciar Quiz", entonces el sistema limpia las selecciones anteriores y lo redirige al inicio del cuestionario.

### Tablero de requerimientos.

El Tablero de Requerimientos organiza el trabajo en tres Sprints de una semana cada uno, siguiendo la metodología Scrum definida para el proyecto. Cada columna representa un corte funcional (Slice) que agrupa las historias y tareas correspondientes a esa etapa.

**TABLERO DE REQUERIMIENTOS**

| Sprint 1: Diseño y Arquitectura | Sprint 2: Core/Base | Sprint 3: Expansión y cierre |
| --- | --- | --- |
| HU-01 (Diseño IU del Quiz)<br>HU-02 (Maquetación vista Resultado) | HU-01 (Lógica JS del Quiz)<br>HU-02 (Conexión con API de música)<br>HU-05 (Botón de reiniciación) | HU-03 (Lógica de la playlist en la API)<br>HU-04 (Integración del Widget de reproducción)<br>Pruebas de usabilidad y ajuste visual (CSS) |

---

> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [⬅️ 1. Planeación](01-planeacion.md) · [3. Modelo de Análisis ➡️](03-modelo-analisis.md)
