> [🏠 Inicio (README)](../../README.md) · [📂 2. Requerimientos](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](reglas-del-negocio.md) · [Siguiente ➡️](../../ModAnalisis/secciones/modelo-de-ambiente.md)

# Gestión del proyecto:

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

## Tablero de requerimientos.

El Tablero de Requerimientos organiza el trabajo en tres Sprints de una semana cada uno, siguiendo la metodología Scrum definida para el proyecto. Cada columna representa un corte funcional (Slice) que agrupa las historias y tareas correspondientes a esa etapa.

**TABLERO DE REQUERIMIENTOS**

| Sprint 1: Diseño y Arquitectura | Sprint 2: Core/Base | Sprint 3: Expansión y cierre |
| --- | --- | --- |
| HU-01 (Diseño IU del Quiz)<br>HU-02 (Maquetación vista Resultado) | HU-01 (Lógica JS del Quiz)<br>HU-02 (Conexión con API de música)<br>HU-05 (Botón de reiniciación) | HU-03 (Lógica de la playlist en la API)<br>HU-04 (Integración del Widget de reproducción)<br>Pruebas de usabilidad y ajuste visual (CSS) |

---

> [🏠 Inicio (README)](../../README.md) · [📂 2. Requerimientos](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](reglas-del-negocio.md) · [Siguiente ➡️](../../ModAnalisis/secciones/modelo-de-ambiente.md)
