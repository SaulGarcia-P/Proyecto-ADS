> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-ambiente.md) · [Siguiente ➡️](caracteristicas-de-alto-nivel-del-sistema.md)

# Modelo de contexto

El modelo de contexto presenta a FindMus como un sistema único (caja negra) y muestra las relaciones de alto nivel con las personas y sistemas externos que interactúan con él. A diferencia del modelo de ambiente, este se enfoca en la vista estructural del sistema según el Nivel 1 del modelo C4, y sirve como punto de partida para el diagrama de contenedores (Nivel 2).

El modelo C4 propone cuatro niveles de abstracción; el primero de ellos es el diagrama de contexto. En esta vista, FindMus se representa como una caja única, y solo se muestran las relaciones con los actores y sistemas externos, ocultando deliberadamente la complejidad interna de la aplicación.

![Figura 2. Diagrama de contexto del sistema FindMus (C4 Nivel 1)](../images/image7.png)

## Descripción de actores y sistemas externos

El diagrama anterior se complementa con la siguiente descripción de cada elemento, siguiendo la nomenclatura estándar de C4 para identificar personas, sistemas de software y sistemas externos.

| Elemento | Tipo C4 | Descripción | Responsabilidad en el contexto |
| --- | --- | --- | --- |
| Usuario Visitante | Person | Oyente sin autenticación. | Inicia el flujo: responde quiz, recibe recomendación. |
| FindMus | Software System | Aplicación web cliente-servidor. | Procesa quiz, genera recomendación, gestiona playlist. |
| API Spotify / Last.fm | External System | Proveedor de catálogo musical. | Suministra canciones, metadatos y reproductor. |
| Equipo de Desarrollo | Person (stakeholder) | Diseñadores y desarrolladores. | Construye, despliega y mantiene. |
| Profesora / Evaluadores | Person (stakeholder) | Académicos. | Valida cumplimiento metodológico. |

## Flujos principales

Se describen a continuación los tres flujos de interacción más importantes del sistema en su contexto.

- Flujo 1. Descubrimiento musical: El usuario Visitante accede a FindMus desde su navegador, responde el quiz de 3 a 5 preguntas y envía sus respuestas. FindMus procesa las respuestas, consulta la API de Spotify/Last.fm, calcula una canción principal y la muestra al usuario.
- Flujo 2. Historial: Cada recomendación generada se guarda en el almacenamiento local del navegador. El usuario puede consultar su historial y generar una playlist con recomendaciones previas (RF-05).
- Flujo 3. Soporte y validación: El Equipo de Desarrollo mantiene la aplicación y despliega nuevas versiones. La Profesora/Evaluadores revisan el cumplimiento de los requerimientos.

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-ambiente.md) · [Siguiente ➡️](caracteristicas-de-alto-nivel-del-sistema.md)
