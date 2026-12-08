> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](definicion-del-estilo-arquitectonico.md) · [Siguiente ➡️](modelo-de-robustez.md)

# Modelo de objetos

## Descripción

El modelo de objetos representa la estructura estática de FindMus, identificando los principales objetos que participan en el funcionamiento del sistema, sus atributos, responsabilidades y relaciones.

Su propósito es establecer cómo se organiza la información y cómo se relacionan los elementos necesarios para ejecutar el cuestionario, generar recomendaciones musicales y administrar el historial.

Para FindMus se identifican los siguientes objetos principales:

1. Usuario

Representa a la persona que utiliza la aplicación. El usuario puede acceder como visitante, sin necesidad de registrarse o iniciar sesión.

2. Quiz

Representa el conjunto de preguntas utilizadas para identificar las preferencias musicales del usuario.

3. Pregunta

Contiene cada pregunta del cuestionario y las opciones disponibles para responderla.

4. Respuesta

Representa la opción seleccionada por el usuario para una pregunta determinada. Se utiliza durante el procesamiento del cuestionario y no se almacena de manera persistente.

5. PerfilMusical

Contiene las etiquetas musicales obtenidas a partir de las respuestas, como género, energía, época y estado de ánimo.

6. MotorRecomendacion

Es el encargado de procesar el perfil musical y aplicar los criterios de afinidad y novedad para seleccionar una canción principal.

7. Cancion

Representa la información de una canción obtenida del proveedor externo, incluyendo título, artista, portada e identificador externo.

8. Playlist

Representa una colección de canciones relacionadas con la recomendación principal. Se genera únicamente cuando existen al menos cinco canciones afines disponibles.

9. Historial

Almacena las recomendaciones generadas anteriormente para permitir su consulta y la construcción de una playlist histórica.

10. ClienteAPIExterna

Representa el módulo encargado de comunicarse con Spotify Web API, Last.fm u otro proveedor seleccionado.

---

> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](definicion-del-estilo-arquitectonico.md) · [Siguiente ➡️](modelo-de-robustez.md)
