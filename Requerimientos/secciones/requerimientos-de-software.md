> [🏠 Inicio (README)](../../README.md) · [📂 2. Requerimientos](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](vision-del-producto.md) · [Siguiente ➡️](definicion-de-stakeholders.md)

# Requerimientos de software:

## Requerimientos Funcionales (RF)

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

## Requerimientos No Funcionales (RNF)

**RNF-01: Usabilidad y Simplicidad**

La interfaz web debe ser responsiva (adaptable a dispositivos móviles y de  escritorio) y permitir completar el quiz y obtener la recomendación en menos de 2 minutos.

**RNF-02: Rendimiento / Tiempo de Respuesta**

La generación de la recomendación desde que se envía el quiz hasta que se despliega en pantalla no debe exceder los 5 segundos.

**RNF-03: Mantenibilidad e Integración**

El sistema se conectará a la API pública de un proveedor de música (p. ej. Spotify Web API / Last.fm) consumiendo servicios en formato JSON.

**RFX-01: Protección de copyright.**

Asimismo, la aplicación deberá identificar y atribuir correctamente a los artistas, compositores, intérpretes y demás titulares de derechos cuando corresponda, evitando presentar contenido protegido como propiedad de la aplicación o de sus desarrolladores.

---

> [🏠 Inicio (README)](../../README.md) · [📂 2. Requerimientos](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](vision-del-producto.md) · [Siguiente ➡️](definicion-de-stakeholders.md)
