> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-dominio.md) · [Siguiente ➡️](especificacion-de-requerimientos.md)

# Diccionario de datos

El presente Diccionario de Datos de FindMus, define las estructuras de datos lógicas independientes de la implementación física y será sometido a refinamiento durante la etapa de Diseño una vez concretado el esquema final de respuestas de la API externa y el algoritmo de ponderación.

## Respuestas Quiz:

Representa las selecciones crudas ingresadas por el usuario visitante al responder el cuestionario de 5 preguntas (referenciado en RF-01 y RN102). Se almacena únicamente de forma efímera en memoria/sesión (RN106).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Quiz_id | String | UUID v4 (36 caracteres) | Cadena alfanumerica | Identificador temporal de la ejecución actual del quiz en el navegador |
| Resp_tex | Char/string | 1 caracter | A, B, C, D | Respuesta a pregunta 1. Obligatorio (RN102). |
| Resp_ep | Char/string | 1 caracter | A, B, C, D, E, F, G | Respuesta a pregunta 2. Obligatorio (RN102). |
| Resp_val | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 3. Obligatorio (RN102). |
| Resp_desc | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 4. Obligatorio (RN102). |
| Resp_rec | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 5. Obligatorio (RN102). |

## Perfil Semilla:

Representa el objeto intermedio generado tras aplicar la tabla de conversión (RN109) sobre Respuestas Quiz. Contiene los parámetros normalizados que se envían a la API externa de música.

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Seed_gen | Array | 1 a 3 elem. Max 30 car. | Catálogo de la API | Géneros musicales derivados de las respuestas de textura y época (RN109). |
| Targ_nrg | float | Decimal (2) | 0.00 a 1.00 | Nivel de intensidad y actividad sonora calculado a partir de preguntas 1 y 3. |
| Targ_val | float | Decimal (2) | 0.00 a 1.00 | Nivel de positividad emocional (melancolía cercana a 0.1, fiesta a 0.9) |
| Era_range | object/string | YYYY-YYYY | 1960-2029 | Rango de años de lanzamiento filtrado según la época elegida en la pregunta 2. |
| Exc_tags | Array | 1 a 2 elem. | Nombre genero | Etiquetas de exclusión derivadas de pregunta 5 para filtrar no deseados. |
| Novel_fact | float | Decimal (2) | 0.00 a 1.00 | Índice de exploración (popularidad inversa) ajustado según la pregunta 4 para evitar burbujas repetitivas. |

## Canción:

Representa tanto la canción principal recomendada (RF-02, RN103) como cada elemento individual dentro de una playlist o del historial. Incluye los atributos necesarios para cumplir con los derechos de autor (RFX-01).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Track_id | String | Alfanumérico (22 a 36 chars) | Id único del proveedor externo | ID único de la pista en proveedor. Semilla para expandir a playlist (RN107). |
| Título | String | 1 a 150 chars | UTF-8 not null | Nombre oficial de la canción recomendada |
| Artista | String | 1 a 150 chars | UTF-8 not null | Nombre del intérprete o banda principal. Atribución obligatoria (RFX-01). |
| Album | String | 1 a 150 chars | UTF-8 | Nombre del álbum o sencillo al que pertenece la pista (RFX-01). |
| Portada_url | String | URL (https://...) | Max. 500 chars | Nombre del álbum o sencillo al que pertenece la pista (RFX-01). |
| Embed_url | String | URL (https://...) | Max. 500 chars | URL del widget reproductor embebido del proveedor externo (RN105). |
| Desc_mood | String | 10 a 200 chars | UTF-8 | Frase breve contextual generada por el sistema según el perfil |
| Prov_orig | String | 10 a 30 chars | Spotify, Apple Music | Nombre de la plataforma de origen para atribución de derechos (RFX-01). |

## Playlist:

Representa la colección de canciones afines generada al expandir una recomendación (RF-03) o al consolidar el historial de recomendaciones almacenado en el navegador (RF-05).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Playlist_id | String | UUID v4 (36 chars max) | Cadena alfanumérica unica | Identificador temporal de la lista generada en la sesión actual. |
| Tip_playlist | String | Enum/Texto | Expandida o histórica | Indica si proviene de expandir la canción semilla (RF-03) o de las recomendaciones acumuladas (RF-05). |
| Strack_id | String | 22 a 36 chars | Track_id si es válida o NULL si es historica | Referencia a la canción principal utilizada como semilla (RN107). |
| canciones | Array | Min 5 elem (para expandir) | Lista de objetos tipo cancion | Colección de pistas afines. Debe contener al menos 5 temas para ser válida (RN104). |
| Tot_pis | Integer | Natural | >=5 (expandida)<br>>=1 (histórica) | Contador total de canciones contenidas en la lista (RN104). |
| Fec_crea | DateTime | ISO 8601 | Fecha y hora válida | Marca temporal en la que se generó o actualizó la lista durante la sesión. |

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-dominio.md) · [Siguiente ➡️](especificacion-de-requerimientos.md)
