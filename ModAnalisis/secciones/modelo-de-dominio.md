> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-crc.md) · [Siguiente ➡️](diccionario-de-datos.md)

# Modelo de Dominio

En esta parte representamos los principales conceptos que intervienen en el proceso de descubrimiento y recomendación musical, así como las relaciones que existen entre ellos. Su propósito es establecer una representación conceptual del sistema, identificando las entidades, características y las debidas asociaciones necesarias para cumplir con los requerimientos funcionales.

Este modelo se construye a partir de las clases candidatas identificadas en el Modelo CRC, las reglas de negocio y el Diccionario de Datos. Se centra en los elementos relacionados con el cuestionario musical, la construcción del perfil del usuario, la recomendación de canciones y la generación de playlists.

## Identificación de entidades y conceptos del dominio

| Entidad o concepto | Descripción |
| --- | --- |
| Quiz | Representa una ejecución del cuestionario mediante el cual se recopilan las preferencias musicales del usuario. |
| Pregunta | Contiene el enunciado y las opciones que se presentan durante el cuestionario. |
| Respuesta | Representa la opción seleccionada por el usuario para una pregunta determinada. |
| PerfilMusical | Representa el conjunto de características musicales obtenido al procesar las respuestas del quiz. |
| EtiquetaSemilla | Representa los parámetros normalizados de género, energía, época, estado de ánimo y exclusiones que permiten orientar la recomendación. |
| Canción | Representa una pista musical obtenida del proveedor externo, incluyendo sus metadatos y datos de atribución. |
| Playlist | Representa una colección de canciones relacionadas, generada a partir de una canción principal o de recomendaciones anteriores. |
| Historial | Representa el conjunto de recomendaciones musicales registradas para su consulta posterior. |

Además, no debemos olvidar los siguientes conceptos que nos permiten realizar las operaciones del dominio:

- MotorRecomendacion: procesa el perfil musical y selecciona la canción principal; también permite generar playlists relacionadas.
- ClienteAPIExterna: establece la comunicación con el proveedor de música para consultar canciones y obtener sus metadatos.
- RepositorioHistorial: permite almacenar y recuperar los registros de recomendaciones.
- GestorErrores: administra las situaciones en las que el cuestionario está incompleto, la API presenta fallos o no existen suficientes canciones para generar una playlist.

## Relaciones entre los elementos del dominio

- Quiz – Pregunta: un quiz está compuesto por un conjunto de entre 3 y 5 preguntas. Estas deben responderse en su totalidad para continuar con la generación de una recomendación (RN102).
- Pregunta – Respuesta: cada pregunta puede tener diferentes opciones de respuesta, de las cuales el usuario selecciona una durante la ejecución del cuestionario.
- Respuesta – PerfilMusical: las respuestas seleccionadas se procesan mediante la tabla de conversión definida en la regla RN109 para construir el perfil musical.
- PerfilMusical – EtiquetaSemilla: el perfil contiene las etiquetas y parámetros normalizados que describen las preferencias musicales del usuario y sirven como referencia para el motor de recomendación.
- MotorRecomendacion – Cancion: el motor utiliza el perfil musical para consultar canciones candidatas y seleccionar exactamente una canción principal por ejecución del quiz (RN103).
- Cancion – Playlist: una canción principal puede utilizarse como semilla para generar una playlist con canciones afines. Para que la lista sea válida debe contener al menos cinco canciones (RN104 y RN107).
- Cancion – Historial: cada recomendación principal genera un registro con los metadatos de la canción para permitir su consulta posterior mediante el historial (RF-05).
- Historial – Playlist: las recomendaciones registradas pueden utilizarse para construir una playlist histórica, reuniendo las canciones obtenidas anteriormente.

## Reglas y restricciones del dominio

El modelo considera las siguientes restricciones que determinan la relación entre sus elementos:

- El usuario puede utilizar el cuestionario sin necesidad de autenticarse (RN101).
- Todas las preguntas deben tener una respuesta antes de generar una recomendación (RN102).
- Cada ejecución del quiz produce una sola canción principal (RN103).
- Una playlist derivada requiere un mínimo de cinco canciones afines (RN104).
- Las respuestas del quiz y el perfil musical no deben persistirse más allá de la sesión del navegador (RN106).
- La canción principal debe utilizarse como semilla para generar la playlist derivada (RN107).
- Los metadatos de las canciones deben conservar la atribución correspondiente al proveedor y a sus titulares de derechos (RFX-01).

## Representación gráfica del dominio

![Representación gráfica del dominio de FindMus](../images/image9.png)

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-crc.md) · [Siguiente ➡️](diccionario-de-datos.md)
