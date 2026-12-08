> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](especificacion-de-requerimientos.md) · [Siguiente ➡️](algoritmos.md)

# Modelo de comportamiento

Vamos a ver cómo funciona el sistema durante su ejecución: qué acciones realiza el usuario, cómo responde la aplicación y cómo interactúan sus componentes para generar una recomendación musical.

A diferencia del Modelo de Dominio, que describe los elementos y sus relaciones, aquí vamos a representar el comportamiento dinámico del sistema. El comportamiento de FindMus se organiza alrededor de un proceso principal: recopilar las preferencias musicales del usuario mediante un cuestionario breve, procesar sus respuestas para construir un perfil musical temporal y utilizarlo para obtener una recomendación.

## Comportamiento general del sistema

El funcionamiento de FindMus se divide en las etapas siguientes:

## 1. Inicio de la interacción

El usuario ingresa a la aplicación y encuentra la opción para comenzar el cuestionario musical. No es necesario crear una cuenta ni iniciar sesión para utilizar la funcionalidad principal del sistema.

## 2. Aplicación del cuestionario

El sistema presenta un conjunto de entre 3 y 5 preguntas relacionadas con las preferencias musicales del usuario. Cada pregunta contiene diferentes opciones de respuesta que permiten identificar características de sus gustos.

## 3. Validación de respuestas

Antes de continuar, el sistema verifica que todas las preguntas hayan sido respondidas. Si existe alguna respuesta pendiente, se solicita al usuario completarla para poder avanzar.

## 4. Construcción del perfil musical

Una vez completado el cuestionario, las respuestas son procesadas mediante una tabla de conversión que permite transformarlas en parámetros musicales normalizados. Estos parámetros conforman un perfil musical temporal que orienta la búsqueda de canciones.

## 5. Generación de recomendación

El motor de recomendación utiliza el perfil musical para consultar canciones candidatas mediante el proveedor externo de música. Posteriormente, selecciona una canción principal que representa la recomendación obtenida para esa ejecución del cuestionario.

## 6. Generación de playlist

A partir de la canción principal, el sistema realiza una búsqueda de canciones relacionadas para construir una playlist. Esta debe contener al menos cinco canciones para considerarse válida.

## 7. Presentación de resultados

Finalmente, la aplicación presenta la canción recomendada y la playlist correspondiente. El usuario puede consultar la información musical obtenida y continuar explorando las canciones sugeridas.

## 8. Registro en el historial

La recomendación principal se registra para permitir su consulta posterior. El historial conserva los metadatos de las canciones recomendadas, sin almacenar las respuestas del cuestionario ni el perfil musical temporal.

## Diagrama de actividades

El diagrama de actividades representa la secuencia de acciones que se ejecutan durante el proceso principal de FindMus. También permite identificar los puntos de decisión y las condiciones necesarias para continuar con la recomendación musical.

El flujo comienza cuando el usuario inicia el cuestionario y termina cuando se muestran los resultados. Durante el proceso se contemplan validaciones para evitar que el sistema genere recomendaciones con información incompleta.

## Diagrama de secuencia

El diagrama de secuencia representa la comunicación entre el usuario, la interfaz de FindMus, el módulo encargado del cuestionario, el motor de recomendación y el proveedor externo de música.

La interacción comienza cuando el usuario solicita iniciar el cuestionario. La interfaz presenta las preguntas y recibe las respuestas seleccionadas. Posteriormente, estas son enviadas al módulo de procesamiento para construir el perfil musical temporal.

Una vez generado el perfil, el motor de recomendación realiza las consultas necesarias al proveedor externo para obtener canciones candidatas. Después de seleccionar la canción principal, solicita canciones relacionadas para construir la playlist y devuelve los resultados a la interfaz.

Finalmente, la recomendación principal se registra en el historial y los resultados se presentan al usuario.

## Escenarios de comportamiento

Para describir las diferentes situaciones que pueden presentarse durante la ejecución del sistema, se identifican los siguientes escenarios:

**Escenario principal: generación de recomendación musical**

- El usuario ingresa a FindMus.
- Selecciona la opción para comenzar el cuestionario.
- Responde todas las preguntas presentadas.
- El sistema valida que no existan respuestas pendientes.
- Se construye el perfil musical temporal.
- El motor de recomendación consulta canciones al proveedor externo.
- Se selecciona una canción principal.
- Se genera una playlist con canciones relacionadas.
- La recomendación se registra en el historial.
- El sistema muestra los resultados al usuario.

**Escenario alternativo 1: cuestionario incompleto**

- El usuario deja una o más preguntas sin responder.
- El sistema identifica que existen respuestas pendientes.
- Se solicita completar las preguntas faltantes.
- No se inicia el proceso de recomendación hasta que el cuestionario esté completo.

**Escenario alternativo 2: error en el proveedor externo**

- El motor de recomendación solicita información musical al proveedor externo.
- El servicio no responde o devuelve un error.
- El sistema identifica que no fue posible completar la consulta.
- Se informa al usuario que ocurrió un problema al obtener las recomendaciones.

**Escenario alternativo 3: cantidad insuficiente de canciones**

- El sistema obtiene una canción principal.
- Se solicitan canciones relacionadas para construir la playlist.
- El resultado contiene menos de cinco canciones.
- La playlist no cumple con la cantidad mínima establecida.
- El sistema identifica que no se pudo generar una playlist válida.

## Consideraciones del comportamiento

El comportamiento del sistema debe respetar las reglas de negocio establecidas durante el análisis de requerimientos:

- El cuestionario puede utilizarse sin autenticación (RN101).
- Se requiere responder todas las preguntas antes de generar una recomendación (RN102).
- Cada ejecución del cuestionario produce una sola canción principal (RN103).
- La playlist debe contener un mínimo de cinco canciones (RN104).
- Las respuestas y el perfil musical son temporales y no deben persistirse más allá de la sesión del navegador (RN106).
- La canción principal funciona como punto de partida para generar la playlist relacionada (RN107).
- Los metadatos de las canciones deben conservar la atribución correspondiente (RFX-01).

En conclusión, el Modelo de Comportamiento permite comprender cómo se desarrolla el proceso de recomendación musical de FindMus, identificando las interacciones entre sus componentes, las decisiones que determinan el flujo de ejecución y las situaciones alternativas que pueden presentarse. Esta representación sirve como base para el desarrollo posterior de los algoritmos y los modelos de interacción del sistema.

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](especificacion-de-requerimientos.md) · [Siguiente ➡️](algoritmos.md)
