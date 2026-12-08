> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](caracteristicas-de-alto-nivel-del-sistema.md) · [Siguiente ➡️](modelo-de-dominio.md)

# Modelo CRC

El modelo CRC (Class–Responsibility–Collaboration) identifica las clases que componen el sistema FindMus, sus responsabilidades y las colaboraciones necesarias para cumplirlas. Se utiliza como herramienta de análisis previa al modelo de objetos y es consistente con las características de alto nivel, los requerimientos funcionales y las reglas de negocio.

## Identificación de clases candidatas

A partir del análisis de sustantivos y verbos de los requerimientos y reglas de negocio, se identificaron doce clases candidatas. Se descartaron aquellas que corresponden a actores externos (Usuario Visitante) o a servicios externos (API), que se representan como colaboradores y no como clases del sistema.

| Clase | Tipo | Origen (RF/RN) |
| --- | --- | --- |
| Quiz | Entidad | RF-01, RN102 |
| Pregunta | Entidad | RF-01 |
| Respuesta | Entidad | RF-01, RN109 |
| PerfilMusical | Entidad | RF-01, RF-02 |
| EtiquetaSemilla | Value Object | RN109 |
| MotorRecomendacion | Servicio de dominio | RF-02, RF-03 |
| Cancion | Entidad | RF-02, RF-03 |
| Playlist | Entidad | RF-03, RF-05 |
| Historial | Entidad | RF-05 |
| ClienteAPIExterna | Servicio de infraestructura | RF-02, RF-03, RN108 |
| RepositorioHistorial | Servicio de persistencia | RF-05, RN106 |
| GestorErrores | Servicio de soporte | RN108 |

## Tarjetas CRC

A continuación, se presentan las tarjetas CRC de cada clase. Cada tarjeta documenta el nombre de la clase, sus responsabilidades y sus colaboradores.

**Clase: Quiz**

| Responsabilidades | Colaboradores |
| --- | --- |
| Conocer las preguntas que lo componen | Pregunta |
| Validar que todas las preguntas tengan respuesta (RN102) | Respuesta |
| Recibir y almacenar las respuestas del usuario | Respuesta |
| Notificar las preguntas faltantes si el quiz está incompleto | GestorErrores |
| Entregar las respuestas completas al motor | PerfilMusical |
| Permitir reiniciar el cuestionario (RF-04) | -- |

**Tarjeta 1. Quiz**

**Clase: Pregunta**

| Responsabilidades | Colaboradores |
| --- | --- |
| Conocer su enunciado y opciones de respuesta | -- |
| Conocer la categoría a la que pertenece | EtiquetaSemilla |
| Indicar si ha sido respondida | Respuesta |
| Proveer la opción seleccionada por el usuario | Respuesta |

**Tarjeta 2. Pregunta**

**Clase: Respuesta**

| Responsabilidades | Colaboradores |
| --- | --- |
| Conocer la opción seleccionada por el usuario | Pregunta |
| Conocer la pregunta a la que responde | Pregunta |
| Traducirse a una etiqueta semilla (RN109) | EtiquetaSemilla |

**Tarjeta 3. Respuesta**

**Clase: PerfilMusical**

| Responsabilidades | Colaboradores |
| --- | --- |
| Agrupar las etiquetas semilla derivadas de las respuestas. | EtiquetaSemilla |
| Representar el gusto y estado de ánimo del usuario. | Quiz |
| Servir como entrada al motor de recomendación. | MotorRecomendacion |
| No persistirse más allá de la sesión (RN106). | -- |

**Tarjeta 4. PerfilMusical**

**Clase: EtiquetaSemilla**

| Responsabilidades | Colaboradores |
| --- | --- |
| Representar una etiqueta de género, energía, época o mood | -- |
| Ser inmutable (value object) | -- |
| Provenir de la tabla de conversión de respuestas (RN109) | Respuesta |
| Alimentar la consulta a la API externa | ClienteAPIExterna |

**Tarjeta 5. EtiquetaSemilla**

**Clase: MotorRecomendacion**

| Responsabilidades | Colaboradores |
| --- | --- |
| Recibir el perfil musical del usuario | PerfilMusical |
| Calcular exactamente una canción principal (RN103) | Cancion |
| Combinar afinidad con el perfil y novedad musical | EtiquetaSemilla |
| Solicitar candidatas a la API externa | ClienteAPIExterna |
| Generar una playlist si hay al menos 5 canciones (RN104) | Playlist |
| Usar la canción principal como semilla (RN107) | Cancion, Playlist |
| Mantenerse separado de la integración con el proveedor (RNF-03) | ClienteAPIExterna |
| Informar errores de la API (RN108) | GestorErrores |

**Tarjeta 6. MotorRecomendacion**

**Clase: Cancion**

| Responsabilidades | Colaboradores |
| --- | --- |
| Conocer título, artista, portada y URI. | -- |
| Servir como canción principal recomendada (RN103) | MotorRecomendacion |
| Servir como semilla para la playlist (RN107) | Playlist |
| Provenir de API externa | ClienteAPIExterna |
| Ser reproducible mediante el widget embebido (RN105) | -- |

**Tarjeta 7. Cancion**

**Clase: Playlist**

| Responsabilidades | Colaboradores |
| --- | --- |
| Agrupar al menos 5 canciones afines (RN104) | Cancion |
| Derivarse de la canción principal (RN107) | Cancion |
| Ser reproducible mediante el widget embebido (RN105) | Cancion |
| Poder generarse a partir del historial (RF-05) | Historial |

**Tarjeta 8. Playlist**

**Tarjeta 9. Historial**

**Clase: Historial**

| Responsabilidades | Colaboradores |
| --- | --- |
| Registrar cada recomendación generada (RF-05) | Cancion, PerfilMusical |
| Recuperar recomendaciones previas | RepositorioHistorial |
| Permitir generar una playlist histórica (RF-05) | Playlist |
| No almacenar datos del quiz (RN106) | PerfilMusical |

**Clase: ClienteAPIExterna**

| Responsabilidades | Colaboradores |
| --- | --- |
| Consumir la API de Spotify o Last.fm en JSON (RNF-03) | -- |
| Buscar canciones afines a las etiquetas semilla | EtiquetaSemilla |
| Devolver canciones y metadatos al motor | Cancion, MotorRecomendacion |
| Gestionar credenciales en el servidor | -- |
| Informar errores o timeouts (RN108) | GestorErrores |
| Devolver al menos 5 canciones para la playlist (RN104) | Playlist |

**Tarjeta 10. ClienteAPIExterna**

**Tarjeta 11. RepositorioHistorial**

**Clase: RepositorioHistorial**

| Responsabilidades | Colaboradores |
| --- | --- |
| Persistir el historial en localStorage del navegador (RF-05) | Historial |
| Recuperar el historial almacenado | Historial |
| Serializar y recuperar los registros en formato JSON | -- |
| Garantizar que no se persistan datos del quiz (RN106) | Historial |

**Clase: GestorErrores**

| Responsabilidades | Colaboradores |
| --- | --- |
| Informar al usuario cuando la API falla (RN108) | ClienteAPIExterna |
| Ofrecer reintentar la operación (RN108) | MotorRecomendacion |
| Notificar preguntas faltantes del quiz (RN102) | Quiz |
| Informar cuando no se alcanza el umbral de 5 canciones (RN104) | Playlist |

**Tarjeta 12. GestorErrores**

## Relación entre clases

Las tarjetas CRC se complementan con un diagrama de colaboración que muestra las relaciones principales entre las clases. En él se identifican relaciones de composición (el Quiz contiene Preguntas), agregación (la Playlist contiene Canciones), dependencia (el Motor produce una Canción) y asociación (el Historial se comunica con el Repositorio).

![Figura 3. Diagrama CRC del sistema FindMus](../images/image8.png)

## Trazabilidad con características y requerimientos

Finalmente, la siguiente matriz de trazabilidad vincula cada clase del modelo CRC con las características de alto nivel, los requerimientos funcionales y las reglas de negocio, garantizando que no existan clases huérfanas y que todos los requerimientos estén cubiertos.

| Clase | CF | RF | RN |
| --- | --- | --- | --- |
| Quiz | CF-01 | RF-01, RF-04 | RN102 |
| Pregunta | CF-01 | RF-01 | — |
| Respuesta | CF-01 | RF-01 | RN109 |
| PerfilMusical | CF-01, CF-02 | RF-01, RF-02 | RN106, RN109 |
| EtiquetaSemilla | CF-01, CF-02 | RF-01, RF-02 | RN109 |
| MotorRecomendacion | CF-02, CF-03 | RF-02, RF-03 | RN103, RN104, RN107, RN108 |
| Cancion | CF-02, CF-03 | RF-02, RF-03 | RN103, RN105, RN107 |
| Playlist | CF-03, CF-05 | RF-03, RF-05 | RN104, RN105, RN107 |
| Historial | CF-05 | RF-05 | RN106 |
| ClienteAPIExterna | CF-02, CF-03 | RF-02, RF-03 | RN104, RN108 |
| RepositorioHistorial | CF-05 | RF-05 | RN106 |
| GestorErrores | CNF-06 | — | RN102, RN104, RN108 |

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](caracteristicas-de-alto-nivel-del-sistema.md) · [Siguiente ➡️](modelo-de-dominio.md)
