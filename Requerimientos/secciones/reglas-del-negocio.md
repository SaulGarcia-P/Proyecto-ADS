> [🏠 Inicio (README)](../../README.md) · [📂 2. Requerimientos](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](definicion-de-actores.md) · [Siguiente ➡️](gestion-del-proyecto.md)

# Reglas del negocio:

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

---

> [🏠 Inicio (README)](../../README.md) · [📂 2. Requerimientos](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](definicion-de-actores.md) · [Siguiente ➡️](gestion-del-proyecto.md)
