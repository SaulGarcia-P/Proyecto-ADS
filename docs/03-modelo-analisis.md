> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [⬅️ 2. Requerimientos](02-requerimientos.md) · [4. Modelo de Diseño ➡️](04-modelo-diseno.md)

# 3. Modelo de Análisis

_Ambiente, contexto, características, CRC, Dominio, Diccionario de datos, especificación, comportamiento, algoritmos e IU_

## Contenido del módulo

- [Modelo de ambiente](secciones/03-modelo-analisis/modelo-de-ambiente.md)
- [Modelo de contexto](secciones/03-modelo-analisis/modelo-de-contexto.md)
- [Características de alto nivel del sistema](secciones/03-modelo-analisis/caracteristicas-de-alto-nivel-del-sistema.md)
- [Modelo CRC](secciones/03-modelo-analisis/modelo-crc.md)
- [Modelo de Dominio](secciones/03-modelo-analisis/modelo-de-dominio.md)
- [Diccionario de datos](secciones/03-modelo-analisis/diccionario-de-datos.md)
- [Especificación de requerimientos](secciones/03-modelo-analisis/especificacion-de-requerimientos.md)
- [Modelo de comportamiento](secciones/03-modelo-analisis/modelo-de-comportamiento.md)
- [Algoritmos](secciones/03-modelo-analisis/algoritmos.md)
- [Flujo de navegación usando IU](secciones/03-modelo-analisis/flujo-de-navegacion-usando-iu.md)

---

## Modelo de ambiente

El modelo de ambiente identifica y describe los elementos externos que interactúan con FindMus, así como las interfaces y restricciones que estos imponen al sistema. Su objetivo es delimitar la frontera del sistema, es decir, qué es responsabilidad de FindMus y qué pertenece a su entorno, y servir como base para el modelo de contexto y para la especificación de requerimientos. Este modelo es consistente con la arquitectura descrita en la sección de Planeación y con la tabla de actores.

![Figura 1. Diagrama de ambiente del sistema FindMus](images/image6.png)

### Elementos del ambiente

A partir del diagrama anterior, se identifican cinco elementos que constituyen el ambiente del sistema. La siguiente tabla describe cada uno, especificando su naturaleza y el tipo de interacción que mantiene con FindMus.

| Elemento | Tipo | Descripción | Interacción con FindMus |
| --- | --- | --- | --- |
| Usuario Visitante | Actor primario | Oyente que busca descubrir música sin autenticarse (RN101) | Responde quiz, recibe recomendación, expande playlist, reinicia quiz |
| API Spotify/Last.fm | Sistema externo | Proveedor de catálogo musical y reproductor embebido | Provee canciones, artistas, portadas, URIs de reproducción |
| Equipo de Desarrollo | Actor de soporte | Diseñadores y desarrolladores del proyecto | Construye, prueba, despliega y mantiene la aplicación |
| Profesora / evaluadores | Actor de validación | Stakeholders académicos | Validan el cumplimiento metodológico y funcional |
| Navegador Web | Canal de interacción | Entorno de ejecución del cliente | Ejecuta la interfaz responsiva (RNF-01) |

### Interfaces

Conocer los elementos del ambiente no es suficiente; es necesario especificar qué información fluye entre ellos. La siguiente tabla detalla las entradas y salidas de cada elemento externo, así como el protocolo o formato en el que se realiza el intercambio.

| Elemento externo | Entrada a FindMus | Salida de FindMus | Formato/Protocolo |
| --- | --- | --- | --- |
| Usuario Visitante | Respuestas del quiz, clics en botones. | Preguntas del quiz, canción recomendada, playlist, mensajes de error. | HTTP/HTTPS (navegador). |
| API Spotify/Last.fm | JSON con canciones, artistas, portadas, URIs. | Consultas de búsqueda y solicitudes de metadatos. | REST/JSON (RNF-03). |
| Equipo de Desarrollo | Código, configuraciones, credenciales. | Logs, métricas, documentación. | Repositorio Git, CI/CD. |
| Profesora/Evaluadores | Criterios de evaluación, retroalimentación. | Documentación, demostraciones, resultados. | Entrega académica |

### Restricciones ambientales

El entorno no solo provee datos, también impone límites. Las siguientes restricciones provienen de las reglas de negocio y condicionan el comportamiento del sistema; se listan a continuación junto con su origen y la implicación que tienen para FindMus.

| Restricción ambiental | Origen | Implicación para FindMus |
| --- | --- | --- |
| La playlist solo se genera si la API devuelve ≥ 5 canciones afines. | RN104 | Dependencia de la disponibilidad del catálogo externo. |
| La reproducción se limita al widget embebido del proveedor. | RN105 | FindMus no aloja audio propio. |
| Si la API falla, el sistema debe informar y ofrecer reintentar. | RN108 | El ambiente puede fallar; el sistema debe ser resiliente. |
| Los datos del quiz no se persisten más allá de la sesión. | RN106 | Límite de privacidad impuesto por el diseño. |
| Obligación de atribuir derechos de autor. | RFX-01 | Restricción legal del entorno. |
| El usuario visitante no requiere autenticación. | RN101 | El flujo principal no depende de sesión. |

### Supuestos y dependencias externas

S-01. El usuario tiene acceso a un navegador web moderno con conexión a una red de internet estable.

S-02. La API de Spotify o Last.fm está disponible y responde en tiempos compatibles con el RNF-02.

S-03. El equipo cuenta con credenciales válidas para la API externa, gestionadas en el servidor.

S-04. El proveedor permite el uso de widget embebido conforme a sus términos.

S-05. El usuario comprende el idioma español.

### Trazabilidad

Finalmente, para garantizar que el modelo de ambiente no sea un artefacto aislado, la siguiente tabla vincula cada elemento del entorno con los requerimientos y reglas de negocio que lo justifican.

| Elemento del ambiente | RF relacionado | RNF relacionado | RN relacionada |
| --- | --- | --- | --- |
| Usuario Visitante | RF-01, RF-02, RF-03, RF-04 | RNF-01 | RN101, RN102, RN103 |
| API Spotify/Last.fm | RF-02, RF-03 | RNF-02, RNF-03 | RN104, RN105, RN108 |
| Equipo de Desarrollo | Todos | RNF-03 | — |
| Profesora/Evaluadores | Todos | — | — |

## Modelo de contexto

El modelo de contexto presenta a FindMus como un sistema único (caja negra) y muestra las relaciones de alto nivel con las personas y sistemas externos que interactúan con él. A diferencia del modelo de ambiente, este se enfoca en la vista estructural del sistema según el Nivel 1 del modelo C4, y sirve como punto de partida para el diagrama de contenedores (Nivel 2).

El modelo C4 propone cuatro niveles de abstracción; el primero de ellos es el diagrama de contexto. En esta vista, FindMus se representa como una caja única, y solo se muestran las relaciones con los actores y sistemas externos, ocultando deliberadamente la complejidad interna de la aplicación.

![Figura 2. Diagrama de contexto del sistema FindMus (C4 Nivel 1)](images/image7.png)

### Descripción de actores y sistemas externos

El diagrama anterior se complementa con la siguiente descripción de cada elemento, siguiendo la nomenclatura estándar de C4 para identificar personas, sistemas de software y sistemas externos.

| Elemento | Tipo C4 | Descripción | Responsabilidad en el contexto |
| --- | --- | --- | --- |
| Usuario Visitante | Person | Oyente sin autenticación. | Inicia el flujo: responde quiz, recibe recomendación. |
| FindMus | Software System | Aplicación web cliente-servidor. | Procesa quiz, genera recomendación, gestiona playlist. |
| API Spotify / Last.fm | External System | Proveedor de catálogo musical. | Suministra canciones, metadatos y reproductor. |
| Equipo de Desarrollo | Person (stakeholder) | Diseñadores y desarrolladores. | Construye, despliega y mantiene. |
| Profesora / Evaluadores | Person (stakeholder) | Académicos. | Valida cumplimiento metodológico. |

### Flujos principales

Se describen a continuación los tres flujos de interacción más importantes del sistema en su contexto.

- Flujo 1. Descubrimiento musical: El usuario Visitante accede a FindMus desde su navegador, responde el quiz de 3 a 5 preguntas y envía sus respuestas. FindMus procesa las respuestas, consulta la API de Spotify/Last.fm, calcula una canción principal y la muestra al usuario.
- Flujo 2. Historial: Cada recomendación generada se guarda en el almacenamiento local del navegador. El usuario puede consultar su historial y generar una playlist con recomendaciones previas (RF-05).
- Flujo 3. Soporte y validación: El Equipo de Desarrollo mantiene la aplicación y despliega nuevas versiones. La Profesora/Evaluadores revisan el cumplimiento de los requerimientos.

## Características de alto nivel del sistema

Las características de alto nivel sintetizan el comportamiento esperado de FindMus desde una perspectiva funcional y no funcional, agrupando los requerimientos en áreas coherentes del sistema. Su objetivo es servir como puente entre el modelo de contexto y los modelos de análisis detallados (CRC, diccionario de datos, comportamiento).

### Características funcionales de alto nivel

Las características funcionales agrupan los cinco requerimientos funcionales de FindMus (RF-01 a RF-05) en áreas coherentes del comportamiento del sistema. Cada característica representa una capacidad completa del producto, no una operación aislada.

| ID | Característica funcional | Descripción de alto nivel | RF / RN relacionados |
| --- | --- | --- | --- |
| CF-01 | Perfilado musical | El sistema presenta un quiz de 3 a 5 preguntas, valida que todas estén respondidas y traduce las respuestas en un perfil musical formado por etiquetas semilla. | RF-01; RN102, RN109 |
| CF-02 | Recomendación individual | A partir del perfil, el sistema consulta el catálogo del proveedor y selecciona exactamente una canción principal combinando afinidad y novedad. | RF-02; RN103, RN109 |
| CF-03 | Expansión a playlist | Desde la canción principal, el usuario puede generar una playlist de al menos cinco canciones afines; si no hay suficientes, el sistema se lo informa. | RF-03; RN104, RN107 |
| CF-04 | Reinicio del flujo | El usuario puede reiniciar el quiz y obtener una nueva recomendación sin autenticarse. | RF-04; RN101 |
| CF-05 | Historial de recomendaciones | Cada recomendación generada se registra (solo metadatos de la canción) y puede consultarse o convertirse en una playlist histórica. | RF-05; RN106 |

### Características no funcionales de alto nivel

Las características no funcionales describen cómo debe comportarse FindMus en cuanto a calidad, restricciones y cumplimiento. Se derivan de los requerimientos no funcionales (RNF-01 a RNF-03), de RFX-01 y de las reglas de negocio asociadas.

| ID | Característica no funcional | Descripción de alto nivel | RNF / RN relacionados |
| --- | --- | --- | --- |
| CNF-01 | Usabilidad y simplicidad | La interfaz debe ser responsiva y permitir completar el quiz y obtener la recomendación en menos de dos minutos. | RNF-01, RN101 |
| CNF-02 | Rendimiento | La generación de la recomendación no debe exceder los cinco segundos desde el envío del quiz. | RNF-02 |
| CNF-03 | Mantenibilidad e integración | El sistema consume servicios en formato JSON y mantiene separada la lógica de recomendación de la integración con el proveedor musical. | RNF-03 |
| CNF-04 | Cumplimiento legal | La aplicación atribuye correctamente a artistas, compositores e intérpretes, y no presenta contenido protegido como propio. | RFX-01 |
| CNF-05 | Privacidad de datos | Los datos capturados en el quiz no se persisten más allá de la sesión del navegador. | RN106 |
| CNF-06 | Resiliencia ante fallos | Si la API externa falla, el sistema informa al usuario y ofrece reintentar la operación. | RN108 |

### Trazabilidad con requerimientos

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

## Modelo CRC

El modelo CRC (Class–Responsibility–Collaboration) identifica las clases que componen el sistema FindMus, sus responsabilidades y las colaboraciones necesarias para cumplirlas. Se utiliza como herramienta de análisis previa al modelo de objetos y es consistente con las características de alto nivel, los requerimientos funcionales y las reglas de negocio.

### Identificación de clases candidatas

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

### Tarjetas CRC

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

### Relación entre clases

Las tarjetas CRC se complementan con un diagrama de colaboración que muestra las relaciones principales entre las clases. En él se identifican relaciones de composición (el Quiz contiene Preguntas), agregación (la Playlist contiene Canciones), dependencia (el Motor produce una Canción) y asociación (el Historial se comunica con el Repositorio).

![Figura 3. Diagrama CRC del sistema FindMus](images/image8.png)

### Trazabilidad con características y requerimientos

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

## Modelo de Dominio

En esta parte representamos los principales conceptos que intervienen en el proceso de descubrimiento y recomendación musical, así como las relaciones que existen entre ellos. Su propósito es establecer una representación conceptual del sistema, identificando las entidades, características y las debidas asociaciones necesarias para cumplir con los requerimientos funcionales.

Este modelo se construye a partir de las clases candidatas identificadas en el Modelo CRC, las reglas de negocio y el Diccionario de Datos. Se centra en los elementos relacionados con el cuestionario musical, la construcción del perfil del usuario, la recomendación de canciones y la generación de playlists.

### Identificación de entidades y conceptos del dominio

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

### Relaciones entre los elementos del dominio

- Quiz – Pregunta: un quiz está compuesto por un conjunto de entre 3 y 5 preguntas. Estas deben responderse en su totalidad para continuar con la generación de una recomendación (RN102).
- Pregunta – Respuesta: cada pregunta puede tener diferentes opciones de respuesta, de las cuales el usuario selecciona una durante la ejecución del cuestionario.
- Respuesta – PerfilMusical: las respuestas seleccionadas se procesan mediante la tabla de conversión definida en la regla RN109 para construir el perfil musical.
- PerfilMusical – EtiquetaSemilla: el perfil contiene las etiquetas y parámetros normalizados que describen las preferencias musicales del usuario y sirven como referencia para el motor de recomendación.
- MotorRecomendacion – Cancion: el motor utiliza el perfil musical para consultar canciones candidatas y seleccionar exactamente una canción principal por ejecución del quiz (RN103).
- Cancion – Playlist: una canción principal puede utilizarse como semilla para generar una playlist con canciones afines. Para que la lista sea válida debe contener al menos cinco canciones (RN104 y RN107).
- Cancion – Historial: cada recomendación principal genera un registro con los metadatos de la canción para permitir su consulta posterior mediante el historial (RF-05).
- Historial – Playlist: las recomendaciones registradas pueden utilizarse para construir una playlist histórica, reuniendo las canciones obtenidas anteriormente.

### Reglas y restricciones del dominio

El modelo considera las siguientes restricciones que determinan la relación entre sus elementos:

- El usuario puede utilizar el cuestionario sin necesidad de autenticarse (RN101).
- Todas las preguntas deben tener una respuesta antes de generar una recomendación (RN102).
- Cada ejecución del quiz produce una sola canción principal (RN103).
- Una playlist derivada requiere un mínimo de cinco canciones afines (RN104).
- Las respuestas del quiz y el perfil musical no deben persistirse más allá de la sesión del navegador (RN106).
- La canción principal debe utilizarse como semilla para generar la playlist derivada (RN107).
- Los metadatos de las canciones deben conservar la atribución correspondiente al proveedor y a sus titulares de derechos (RFX-01).

### Representación gráfica del dominio

![Representación gráfica del dominio de FindMus](images/image9.png)

## Diccionario de datos

El presente Diccionario de Datos de FindMus, define las estructuras de datos lógicas independientes de la implementación física y será sometido a refinamiento durante la etapa de Diseño una vez concretado el esquema final de respuestas de la API externa y el algoritmo de ponderación.

### Respuestas Quiz:

Representa las selecciones crudas ingresadas por el usuario visitante al responder el cuestionario de 5 preguntas (referenciado en RF-01 y RN102). Se almacena únicamente de forma efímera en memoria/sesión (RN106).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Quiz_id | String | UUID v4 (36 caracteres) | Cadena alfanumerica | Identificador temporal de la ejecución actual del quiz en el navegador |
| Resp_tex | Char/string | 1 caracter | A, B, C, D | Respuesta a pregunta 1. Obligatorio (RN102). |
| Resp_ep | Char/string | 1 caracter | A, B, C, D, E, F, G | Respuesta a pregunta 2. Obligatorio (RN102). |
| Resp_val | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 3. Obligatorio (RN102). |
| Resp_desc | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 4. Obligatorio (RN102). |
| Resp_rec | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 5. Obligatorio (RN102). |

### Perfil Semilla:

Representa el objeto intermedio generado tras aplicar la tabla de conversión (RN109) sobre Respuestas Quiz. Contiene los parámetros normalizados que se envían a la API externa de música.

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Seed_gen | Array | 1 a 3 elem. Max 30 car. | Catálogo de la API | Géneros musicales derivados de las respuestas de textura y época (RN109). |
| Targ_nrg | float | Decimal (2) | 0.00 a 1.00 | Nivel de intensidad y actividad sonora calculado a partir de preguntas 1 y 3. |
| Targ_val | float | Decimal (2) | 0.00 a 1.00 | Nivel de positividad emocional (melancolía cercana a 0.1, fiesta a 0.9) |
| Era_range | object/string | YYYY-YYYY | 1960-2029 | Rango de años de lanzamiento filtrado según la época elegida en la pregunta 2. |
| Exc_tags | Array | 1 a 2 elem. | Nombre genero | Etiquetas de exclusión derivadas de pregunta 5 para filtrar no deseados. |
| Novel_fact | float | Decimal (2) | 0.00 a 1.00 | Índice de exploración (popularidad inversa) ajustado según la pregunta 4 para evitar burbujas repetitivas. |

### Canción:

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

### Playlist:

Representa la colección de canciones afines generada al expandir una recomendación (RF-03) o al consolidar el historial de recomendaciones almacenado en el navegador (RF-05).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Playlist_id | String | UUID v4 (36 chars max) | Cadena alfanumérica unica | Identificador temporal de la lista generada en la sesión actual. |
| Tip_playlist | String | Enum/Texto | Expandida o histórica | Indica si proviene de expandir la canción semilla (RF-03) o de las recomendaciones acumuladas (RF-05). |
| Strack_id | String | 22 a 36 chars | Track_id si es válida o NULL si es historica | Referencia a la canción principal utilizada como semilla (RN107). |
| canciones | Array | Min 5 elem (para expandir) | Lista de objetos tipo cancion | Colección de pistas afines. Debe contener al menos 5 temas para ser válida (RN104). |
| Tot_pis | Integer | Natural | >=5 (expandida)<br>>=1 (histórica) | Contador total de canciones contenidas en la lista (RN104). |
| Fec_crea | DateTime | ISO 8601 | Fecha y hora válida | Marca temporal en la que se generó o actualizó la lista durante la sesión. |

## Especificación de requerimientos

La presente sección detalla de manera formal e inequívoca los requerimientos funcionales, no funcionales y restricciones legales del sistema FindMus, estableciendo sus condiciones de operación, entradas, salidas, manejo de excepciones y trazabilidad con las reglas de negocio e historias de usuario definidas previamente. Esta especificación constituye el contrato técnico entre el Modelo de Análisis y el Modelo de Diseño.

### Especificación detallada de requerimientos funcionales

| Campo | Especificación |
| --- | --- |
| Identificador | RF-01 |
| Nombre | Cuestionario de Gustos Musicales (Quiz) |
| Descripción | El sistema presenta al usuario visitante un cuestionario breve compuesto por 5 preguntas cerradas que exploran textura sonora, década de referencia, atributo valorado, canal habitual de descubrimiento y géneros de rechazo. |
| Actor(es) | Usuario Visitante. |
| Precondiciones | El usuario accede a la aplicación web mediante un navegador compatible con conexión a internet (S-01). No requiere autenticación (RN101). |
| Entradas | Selecciones del usuario correspondientes a los atributos Resp_tex, Resp_ep, Resp_val, Resp_desc y Resp_rec, asociadas a un identificador temporal de sesión Quiz_id. |
| Procesamiento | El sistema obtiene y despliega las preguntas vigentes (GET /api/cuestionario).<br>Registra en memoria temporal del navegador cada opción elegida.<br>Al solicitar el envío, valida que las 5 preguntas tengan respuesta válida (RN102).<br>Traduce las respuestas mediante la tabla única de conversión (RN109) para construir el objeto PerfilMusical (Seed_gen, Targ_nrg, Targ_val, Era_range, Exc_tags, Novel_fact).<br>Salidas:Objeto PerfilMusical válido listo para ser procesado por el motor de recomendación. \|<br>Postcondiciones: Las respuestas quedan listas para consulta inmediata sin persistirse en ningún servidor ni almacenamiento permanente (RN106). \|<br>Excepciones: EX-01 (Quiz incompleto): Si falta al menos una respuesta (RN102), el sistema bloquea el envío, resalta la pregunta faltante y solicita completarla. \| Trazabilidad: CF-01, HU-01, RN101, RN102, RN106, RN109. |

| Campo | Especificación |
| --- | --- |
| Identificador | RF-02 |
| Nombre | Generación de recomendación individual |
| Descripción | A partir del perfil semilla calculado en RF-01, el sistema consulta el catálogo del proveedor musical externo y selecciona una única canción principal que equilibre afinidad y exploración musical. |
| Actor(es) | Usuario Visitante, API del Proveedor Musical. |
| Precondiciones | El cuestionario ha sido completado y validado (RF-01, RN102). |
| Entradas | Respuestas del cuestionario enviadas al endpoint<br>POST /api/recomendaciones. |
| Procesamiento | El backend transforma las respuestas en el PerfilMusical (RN109).<br>MotorRecomendacion solicita pistas candidatas a ClienteAPIExterna en formato JSON (RNF-03) dentro de un límite de espera de 3 segundos.<br>Filtra pistas excluidas (Exc_tags) y evalúa cada candidata ponderando afinidad con el perfil y factor de novedad (Novel_fact).<br>Selecciona exactamente una canción principal (RN103) y registra sus metadatos en el historial (RF-05).<br>Salidas: Objeto Cancion con Track_id, Título, Artista, Album, Portada_url, Embed_url, Desc_mood y Prov_orig, desplegado en la vista de resultados junto con el reproductor embebido (RN105) y controles de acción.<br>Postcondiciones: La canción principal queda establecida como semilla activa (Strack_id) para una posible expansión a playlist (RN107) y sus metadatos quedan registrados en el historial.<br>Excepciones: EX-02 (Fallo o timeout de API): Si el servicio externo no responde en 3 s o devuelve error (RN108), el sistema notifica el fallo mediante GestorErrores y permite reintentar conservando las respuestas seleccionadas.<br>Trazabilidad: CF-02, HU-02, HU-04, RNF-02, RNF-03, RFX-01, RN103, RN105, RN107, RN108. |

| Campo | Especificación |
| --- | --- |
| Identificador | RF-03 |
| Nombre | Expansión a Playlist Afín |
| Descripción | Permite al usuario ampliar su experiencia musical generando una lista de reproducción derivada a partir de la canción principal recomendada. |
| Actor(es) | Usuario Visitante, API del Proveedor Musical. |
| Precondiciones | Existe una recomendación individual activa con un Track_id válido (RF-02). |
| Entradas | Solicitud explícita del usuario ("Expandir a Playlist") enviando Track_id como semilla (Strack_id) al endpoint<br>POST /api/playlists/expandir (RN107). |
| Procesamiento | MotorRecomendacion toma la canción principal como semilla única (RN107).<br>Consulta a ClienteAPIExterna pistas relacionadas o similares.<br>Verifica que el conjunto resultante contenga al menos 5 canciones válidas (Tot_pis >= 5, RN104).<br>Construye el objeto Playlist de tipo DERIVADA con su marca temporal Fec_crea.<br>Salidas: Vista de playlist con listado de 5 o más canciones (canciones), mostrando portada, título, artista, atribución de proveedor y acceso al reproductor embebido (RN105).<br>Postcondiciones: La playlist derivada queda activa en la sesión actual para su exploración y reproducción continua.<br>Excepciones: EX-03 (Pistas insuficientes): Si la API externa retorna menos de 5 canciones afines (RN104), el sistema cancela la generación de la playlist e informa al usuario sugiriendo reiniciar el quiz. |

| Campo | Especificación |
| --- | --- |
| Identificador | RF-04 |
| Nombre | Reiniciar Quiz |
| Descripción | Permite al usuario descartar su recomendación o playlist actual y volver al inicio del cuestionario en cualquier momento para explorar nuevas combinaciones. |
| Actor(es) | Usuario Visitante. |
| Precondiciones | El usuario se encuentra en la vista de resultado individual, playlist expandida o historial. |
| Entradas | Evento de clic sobre la acción "Repetir Quiz" / "Reiniciar Quiz". |
| Procesamiento | La interfaz web limpia las selecciones previas (Resp_tex a Resp_rec) y restablece el estado del formulario en el cliente.<br>Genera un nuevo identificador temporal Quiz_id sin invocar persistencia remota (RN106).<br>Redirige al usuario a la vista inicial del cuestionario.<br>Salidas: Vista del cuestionario vacío con todas las preguntas sin seleccionar.<br>Postcondiciones: El usuario puede responder nuevamente el quiz sin necesidad de autenticación (RN101).<br>Excepciones: Ninguna (operación local determinista en la capa de presentación).<br>Trazabilidad: CF-04, HU-05, RNF-01, RN101, RN106. |

| Campo | Especificación |
| --- | --- |
| Identificador | RF-05 |
| Nombre | Playlist Histórica e Historial de Recomendaciones |
| Descripción | El sistema conserva los metadatos de las canciones recomendadas previamente y permite consultarlas o consolidarlas en una lista de reproducción histórica. |
| Actor(es) | Usuario Visitante, Almacenamiento local del navegador. |
| Precondiciones | Se ha generado al menos una recomendación individual mediante RF-02. |
| Entradas | Solicitud de consulta del historial local o solicitud de generación de lista consolidada (POST /api/playlists/historica, enviando los Track_id). |
| Procesamiento | Cada vez que se genera una canción principal en RF-02, el navegador (localStorage) registra únicamente los metadatos de la pista (Track_id, Título, Artista, Album, Portada_url, Embed_url, Prov_orig y fecha), omitiendo las respuestas del quiz (RN106).<br>Al consultar el historial, se recuperan los registros ordenados cronológicamente.<br>Al solicitar la playlist histórica, se construye un objeto Playlist de tipo HISTORICA con Strack_id = NULL y Tot_pis >= 1.<br>Salidas: Listado cronológico de recomendaciones previas o playlist consolidada reproducible mediante el widget embebido.<br>Postcondiciones: El historial permanece disponible para consulta posterior sin comprometer la privacidad de las respuestas del cuestionario (RN106). El historial se conserva únicamente en el navegador y dispositivo del usuario; se pierde si este borra los datos del navegador.<br>Excepciones: EX-04 (Historial vacío): Si aún no existen recomendaciones registradas, el sistema muestra un mensaje informativo invitando al usuario a responder el quiz.<br>Trazabilidad: CF-05, RNF-03, RFX-01, RN106. |

### Especificación de requerimientos no funcionales y restricciones

| ID | Atributo o Categoría | Criterio de aceptación medible | Mecanismo de Cumplimiento | Trazabilidad |
| --- | --- | --- | --- | --- |
| RNF-01 | Usabilidad y simplicidad | El flujo completo (responder las 5 preguntas y visualizar la canción recomendada) debe completarse en menos de 120 segundos (2 minutos). La interfaz debe adaptarse correctamente a resoluciones desde 360 px (móvil) hasta 1920 px (escritorio). | Diseño web responsivo (CSS Grid/Flexbox), cuestionario de 5 pasos sin registro obligatorio (RN101) y controles de acción directos. | CNF-01, HU-01, RN101. |
| RNF-02 | Rendimiento / Tiempo de Respuesta | El tiempo transcurrido desde que el usuario envía el quiz hasta que se despliega la recomendación en pantalla no debe exceder los 5.0 segundos en condiciones normales de red. | Presupuesto de latencia acotado: máximo 3.0 s de timeout en la petición hacia la API musical externa y ≤ 2.0 s para procesamiento interno y renderizado. | CNF-02, RN108. |
| RNF-03 | Mantenibilidad e Interoperabilidad | 100 % de los mensajes intercambiados entre cliente, servidor y API externa deben utilizar formato JSON sobre HTTP/HTTPS. El cambio de proveedor musical no debe requerir modificaciones en la capa de presentación. | Arquitectura cliente-servidor en capas con desacoplamiento mediante la interfaz ClienteAPIExterna y normalización de objetos Cancion. | CNF-03, RF-02, RF-03, RF-05. |
| RFX-01 | Cumplimiento Legal y Copyright | 100 % de las pistas mostradas deben desplegar explícitamente título, artista, álbum y plataforma de origen (Prov_orig), con enlace externo oficial. 0 archivos de audio protegidos alojados en el servidor propio. | Atribución visible en tarjetas y reproductor, y delegación estricta de la reproducción de audio al widget embebido (iframe) del proveedor externo (RN105). | CNF-04, RN105. |

## Modelo de comportamiento

Vamos a ver cómo funciona el sistema durante su ejecución: qué acciones realiza el usuario, cómo responde la aplicación y cómo interactúan sus componentes para generar una recomendación musical.

A diferencia del Modelo de Dominio, que describe los elementos y sus relaciones, aquí vamos a representar el comportamiento dinámico del sistema. El comportamiento de FindMus se organiza alrededor de un proceso principal: recopilar las preferencias musicales del usuario mediante un cuestionario breve, procesar sus respuestas para construir un perfil musical temporal y utilizarlo para obtener una recomendación.

### Comportamiento general del sistema

El funcionamiento de FindMus se divide en las etapas siguientes:

### 1. Inicio de la interacción

El usuario ingresa a la aplicación y encuentra la opción para comenzar el cuestionario musical. No es necesario crear una cuenta ni iniciar sesión para utilizar la funcionalidad principal del sistema.

### 2. Aplicación del cuestionario

El sistema presenta un conjunto de entre 3 y 5 preguntas relacionadas con las preferencias musicales del usuario. Cada pregunta contiene diferentes opciones de respuesta que permiten identificar características de sus gustos.

### 3. Validación de respuestas

Antes de continuar, el sistema verifica que todas las preguntas hayan sido respondidas. Si existe alguna respuesta pendiente, se solicita al usuario completarla para poder avanzar.

### 4. Construcción del perfil musical

Una vez completado el cuestionario, las respuestas son procesadas mediante una tabla de conversión que permite transformarlas en parámetros musicales normalizados. Estos parámetros conforman un perfil musical temporal que orienta la búsqueda de canciones.

### 5. Generación de recomendación

El motor de recomendación utiliza el perfil musical para consultar canciones candidatas mediante el proveedor externo de música. Posteriormente, selecciona una canción principal que representa la recomendación obtenida para esa ejecución del cuestionario.

### 6. Generación de playlist

A partir de la canción principal, el sistema realiza una búsqueda de canciones relacionadas para construir una playlist. Esta debe contener al menos cinco canciones para considerarse válida.

### 7. Presentación de resultados

Finalmente, la aplicación presenta la canción recomendada y la playlist correspondiente. El usuario puede consultar la información musical obtenida y continuar explorando las canciones sugeridas.

### 8. Registro en el historial

La recomendación principal se registra para permitir su consulta posterior. El historial conserva los metadatos de las canciones recomendadas, sin almacenar las respuestas del cuestionario ni el perfil musical temporal.

### Diagrama de actividades

El diagrama de actividades representa la secuencia de acciones que se ejecutan durante el proceso principal de FindMus. También permite identificar los puntos de decisión y las condiciones necesarias para continuar con la recomendación musical.

El flujo comienza cuando el usuario inicia el cuestionario y termina cuando se muestran los resultados. Durante el proceso se contemplan validaciones para evitar que el sistema genere recomendaciones con información incompleta.

### Diagrama de secuencia

El diagrama de secuencia representa la comunicación entre el usuario, la interfaz de FindMus, el módulo encargado del cuestionario, el motor de recomendación y el proveedor externo de música.

La interacción comienza cuando el usuario solicita iniciar el cuestionario. La interfaz presenta las preguntas y recibe las respuestas seleccionadas. Posteriormente, estas son enviadas al módulo de procesamiento para construir el perfil musical temporal.

Una vez generado el perfil, el motor de recomendación realiza las consultas necesarias al proveedor externo para obtener canciones candidatas. Después de seleccionar la canción principal, solicita canciones relacionadas para construir la playlist y devuelve los resultados a la interfaz.

Finalmente, la recomendación principal se registra en el historial y los resultados se presentan al usuario.

### Escenarios de comportamiento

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

### Consideraciones del comportamiento

El comportamiento del sistema debe respetar las reglas de negocio establecidas durante el análisis de requerimientos:

- El cuestionario puede utilizarse sin autenticación (RN101).
- Se requiere responder todas las preguntas antes de generar una recomendación (RN102).
- Cada ejecución del cuestionario produce una sola canción principal (RN103).
- La playlist debe contener un mínimo de cinco canciones (RN104).
- Las respuestas y el perfil musical son temporales y no deben persistirse más allá de la sesión del navegador (RN106).
- La canción principal funciona como punto de partida para generar la playlist relacionada (RN107).
- Los metadatos de las canciones deben conservar la atribución correspondiente (RFX-01).

En conclusión, el Modelo de Comportamiento permite comprender cómo se desarrolla el proceso de recomendación musical de FindMus, identificando las interacciones entre sus componentes, las decisiones que determinan el flujo de ejecución y las situaciones alternativas que pueden presentarse. Esta representación sirve como base para el desarrollo posterior de los algoritmos y los modelos de interacción del sistema.

## Algoritmos

A base de el establecimiento de reglas de negocio y requerimientos que condicionan el algoritmo central: RN102, RN103, RN104, RN107, RN109 y RF-05. Con base en ellas, se propone documentar el algoritmo con los tres artefactos complementarios como lo son, diagrama de flujo para la lógica de decisión, pseudocódigo para la precisión del calculo y un diagrama de actividades UML para el flujo de actividades entre capas.

### Diagrama de Flujo

Distingue el flujo principal que va desde la carga del quiz hasta la generación de la playlist y el registro en el historial local.

![Diagrama de flujo del algoritmo de recomendación FindMus](images/image10.png)

### Pseudocódigo

Se documenta el algoritmo central del backend, el cual implementa la combinación de afinidad con el perfil y novedad musical descrita en el documento (Nivel 3: "el motor no debería limitarse a seleccionar la canción más parecida").

```text
ALGORITMO GenerarRecomendacion(respuestasQuiz)
// --- 1. Validación (RN102) ---
SI longitud(respuestasQuiz) < NUM_PREGUNTAS ENTONCES
DEVOLVER Error("Falta responder al menos una pregunta")
FIN SI
// --- 2. Conversión a etiquetas semilla (RN109) ---
perfil.genero  ← TABLA_GENERO[respuestasQuiz.q1]
perfil.energia ← TABLA_ENERGIA[respuestasQuiz.q3]
perfil.epoca   ← TABLA_EPOCA[respuestasQuiz.q2]
perfil.mood    ← TABLA_MOOD[respuestasQuiz.q3]
perfil.rechazo ← TABLA_RECHAZO[respuestasQuiz.q5]   // filtro negativo
SI perfil NO ES válido ENTONCES
DEVOLVER Error("Perfil musical no válido")
FIN SI
// --- 3. Consulta al proveedor externo (RN108) ---
candidatos ← API_EXTERNA.buscarCanciones(
genero  = perfil.genero,
epoca   = perfil.epoca,
mood    = perfil.mood,
limite  = MAX_CANDIDATOS
)
SI candidatos = NULL O candidatos.vacio ENTONCES
DEVOLVER Error("El servicio de música no respondió. Reintente.")
FIN SI
// --- 4. Filtro por rechazo explícito ---
candidatos ← FILTRAR(candidatos, c → c.genero ≠ perfil.rechazo)
SI candidatos.vacio ENTONCES
DEVOLVER Error("No hay canciones compatibles con su perfil")
FIN SI
// --- 5. Puntuación: afinidad + novedad ---
PARA CADA c EN candidatos HACER
afinidad(c) ← (0.40 × coincideGenero(c, perfil.genero))
+ (0.30 × coincideEpoca(c, perfil.epoca))
+ (0.20 × coincideEnergia(c, perfil.energia))
+ (0.10 × coincideMood(c, perfil.mood))
novedad(c)  ← 1 − popularidadNormalizada(c)
// favorece artistas/épocas poco explorados
puntaje(c)  ← (PESO_AFINIDAD × afinidad(c))
+ (PESO_NOVEDAD  × novedad(c))
FIN PARA
// --- 6. Selección de la canción principal (RN103) ---
ORDENAR candidatos DESCENDENTE POR puntaje
cancionPrincipal ← candidatos[0]
// --- 7. Registro en historial local (RF-05) ---
historial ← localStorage.obtener("historialFindMus") O []
historial.agregar(cancionPrincipal)
localStorage.guardar("historialFindMus", historial)
DEVOLVER cancionPrincipal
FIN ALGORITMO
ALGORITMO ExpandirAPlaylist(cancionPrincipal)
// --- La playlist se deriva de la semilla (RN107) ---
afines ← API_EXTERNA.buscarSimilares(
semilla    = cancionPrincipal.id,
limite     = MAX_PLAYLIST
)
// --- Regla de suficiencia (RN104) ---
SI afines = NULL O longitud(afines) < 5 ENTONCES
DEVOLVER Mensaje("No hay suficientes canciones afines para generar la playlist")
FIN SI
playlist ← [cancionPrincipal] + afines
DEVOLVER playlist   // se muestra con reproductor embed (RN105)
FIN ALGORITMO
ALGORITMO GenerarPlaylistHistorica()
// --- RF-05: playlist con todas las recomendaciones previas ---
historial ← localStorage.obtener("historialFindMus") O []
SI historial.vacio ENTONCES
DEVOLVER Mensaje("Aún no hay recomendaciones guardadas")
FIN SI
playlist ← ELIMINAR_DUPLICADOS(historial, por → id)
DEVOLVER playlist
FIN ALGORITMO
ALGORITMO ReiniciarQuiz()
// --- RF-04: permite volver a empezar en cualquier momento ---
BORRAR respuestas en memoria de la sesión
REDIRIGIR a la pantalla del cuestionario
FIN ALGORITMO
```

Tomando en cuenta que los pesos PESO_AFINIDAD y PESO_NOVEDAD son parámetros ajustables; la combinación garantiza que la recomendación no sea un simple clon del perfil. Por otro lado, el filtro por perfil.rechazo implementa directamente la intención de la RF-01 de capturar “que música produce rechazo absoluto”

### Diagrama de Actividades UML

Este diagrama muestra el reparto de responsabilidades entre el actor Usuario, la capa de presentación/ cliente web y el backend, con los servicios externos como participantes.

![Diagrama de actividades UML de FindMus](images/image11.png)

## Flujo de navegación usando IU

Para definir la experiencia del usuario, el diseño de la interfaz de FindMus se modela a través de un diagrama de flujo de navegación UI Flow Diagram o Storyboard. Este artefacto permite visualizar la ruta que sigue el oyente desde su llegada a la aplicación hasta la obtención de su recomendación musical, así como los posibles desvíos o flujos alternativos.

Metodológicamente, esta navegación se aborda aplicando el concepto de Máquinas de Estados. En este modelo, cada pantalla o vista de la interfaz representa un estado (por ejemplo: Inicio, Cuestionario, Cargando, Recomendación), mientras que las acciones del usuario representan las transiciones que permiten el paso de un estado a otro.

![Flujo de navegación usando interfaz de usuario (IU)](images/image12.png)

---

> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [⬅️ 2. Requerimientos](02-requerimientos.md) · [4. Modelo de Diseño ➡️](04-modelo-diseno.md)
