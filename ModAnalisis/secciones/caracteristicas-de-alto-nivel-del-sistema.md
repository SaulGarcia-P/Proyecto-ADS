> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-contexto.md) · [Siguiente ➡️](modelo-crc.md)

# Características de alto nivel del sistema

Las características de alto nivel sintetizan el comportamiento esperado de FindMus desde una perspectiva funcional y no funcional, agrupando los requerimientos en áreas coherentes del sistema. Su objetivo es servir como puente entre el modelo de contexto y los modelos de análisis detallados (CRC, diccionario de datos, comportamiento).

## Características funcionales de alto nivel

Las características funcionales agrupan los cinco requerimientos funcionales de FindMus (RF-01 a RF-05) en áreas coherentes del comportamiento del sistema. Cada característica representa una capacidad completa del producto, no una operación aislada.

| ID | Característica funcional | Descripción de alto nivel | RF / RN relacionados |
| --- | --- | --- | --- |
| CF-01 | Perfilado musical | El sistema presenta un quiz de 3 a 5 preguntas, valida que todas estén respondidas y traduce las respuestas en un perfil musical formado por etiquetas semilla. | RF-01; RN102, RN109 |
| CF-02 | Recomendación individual | A partir del perfil, el sistema consulta el catálogo del proveedor y selecciona exactamente una canción principal combinando afinidad y novedad. | RF-02; RN103, RN109 |
| CF-03 | Expansión a playlist | Desde la canción principal, el usuario puede generar una playlist de al menos cinco canciones afines; si no hay suficientes, el sistema se lo informa. | RF-03; RN104, RN107 |
| CF-04 | Reinicio del flujo | El usuario puede reiniciar el quiz y obtener una nueva recomendación sin autenticarse. | RF-04; RN101 |
| CF-05 | Historial de recomendaciones | Cada recomendación generada se registra (solo metadatos de la canción) y puede consultarse o convertirse en una playlist histórica. | RF-05; RN106 |

## Características no funcionales de alto nivel

Las características no funcionales describen cómo debe comportarse FindMus en cuanto a calidad, restricciones y cumplimiento. Se derivan de los requerimientos no funcionales (RNF-01 a RNF-03), de RFX-01 y de las reglas de negocio asociadas.

| ID | Característica no funcional | Descripción de alto nivel | RNF / RN relacionados |
| --- | --- | --- | --- |
| CNF-01 | Usabilidad y simplicidad | La interfaz debe ser responsiva y permitir completar el quiz y obtener la recomendación en menos de dos minutos. | RNF-01, RN101 |
| CNF-02 | Rendimiento | La generación de la recomendación no debe exceder los cinco segundos desde el envío del quiz. | RNF-02 |
| CNF-03 | Mantenibilidad e integración | El sistema consume servicios en formato JSON y mantiene separada la lógica de recomendación de la integración con el proveedor musical. | RNF-03 |
| CNF-04 | Cumplimiento legal | La aplicación atribuye correctamente a artistas, compositores e intérpretes, y no presenta contenido protegido como propio. | RFX-01 |
| CNF-05 | Privacidad de datos | Los datos capturados en el quiz no se persisten más allá de la sesión del navegador. | RN106 |
| CNF-06 | Resiliencia ante fallos | Si la API externa falla, el sistema informa al usuario y ofrece reintentar la operación. | RN108 |

## Trazabilidad con requerimientos

La siguiente tabla vincula cada característica de alto nivel con los requerimientos y reglas de negocio que la sustentan, con el fin de verificar que no existan características huérfanas ni requerimientos sin cobertura.

| Característica | RF | RNF / RFX | RN |
| --- | --- | --- | --- |
| CF-01 Perfilado musical | RF-01 | — | RN102, RN109 |
| CF-02 Recomendación individual | RF-02 | RNF-02, RNF-03 | RN103, RN109 |
| CF-03 Expansión a playlist | RF-03 | RNF-03 | RN104, RN107 |
| CF-04 Reinicio del flujo | RF-04 | RNF-01 | RN101 |
| CF-05 Historial de recomendaciones | RF-05 | RNF-03 | RN106 |
| CNF-01 Usabilidad y simplicidad | — | RNF-01 | RN101 |
| CNF-02 Rendimiento | — | RNF-02 | — |
| CNF-03 Mantenibilidad | — | RNF-03 | — |
| CNF-04 Cumplimiento legal | — | RFX-01 | — |
| CNF-05 Privacidad de datos | — | — | RN106 |
| CNF-06 Resiliencia ante fallos | — | — | RN108 |

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-contexto.md) · [Siguiente ➡️](modelo-crc.md)
