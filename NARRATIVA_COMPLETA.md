> [🏠 Inicio (README)](README.md) · [⬇️ Descargar narrativaEq4_Los_ADS.docx](narrativaEq4_Los_ADS.docx?raw=1) · [Requerimientos](Requerimientos/README.md) · [ModAnalisis](ModAnalisis/README.md) · [ModDiseño](ModDiseño/README.md)

<p align="center">
  <img src=".github/assets/image1.png" alt="Escudo Instituto Politécnico Nacional (IPN)" height="95" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src=".github/assets/image2.png" alt="Escudo Escuela Superior de Cómputo (ESCOM)" height="95" />
</p>

# FindMus — Expediente Completo (Narrativa)

**INSTITUTO POLITÉCNICO NACIONAL - ESCOM**  
Ingeniería en Inteligencia Artificial · *21/09/2026*

**NOMBRE DE LA MATERIA:**
- Análisis y Diseño de Sistemas
**NOMBRE DE LOS ALUMNOS:**
- Chapina de la Rosa José Antonio
- García Peñalva Saúl
- López Aguilar Minerva
- Pena Galvez Iokebed
**GRUPO:**
- 4BV1
**NOMBRE DEL Proyecto:**
- FindMus

---

## Contenido

- [**PLANEACIÓN**](#planeación)
  - [Introducción:](#introducción)
  - [Propuesta:](#propuesta)
  - [Objetivo General:](#objetivo-general)
  - [Objetivos específicos:](#objetivos-específicos)
  - [Metodología](#metodología)
  - [Arquitectura del proyecto](#arquitectura-del-proyecto)
  - [Diagrama de contexto](#diagrama-de-contexto)
  - [Cronograma](#cronograma)
- [**REQUERIMIENTOS**](#requerimientos)
  - [Historial de revisiones:](#historial-de-revisiones)
  - [Visión del producto:](#visión-del-producto)
  - [Requerimientos de software:](#requerimientos-de-software)
    - [Requerimientos Funcionales (RF)](#requerimientos-funcionales-rf)
    - [Requerimientos No Funcionales (RNF)](#requerimientos-no-funcionales-rnf)
  - [Definición de Stakeholders:](#definición-de-stakeholders)
  - [Definición de actores:](#definición-de-actores)
  - [Reglas del negocio:](#reglas-del-negocio)
  - [Gestión del proyecto:](#gestión-del-proyecto)
    - [Tablero de requerimientos.](#tablero-de-requerimientos)
- [**MODELO DE ANÁLISIS**](#modelo-de-análisis)
  - [Modelo de ambiente](#modelo-de-ambiente)
    - [Elementos del ambiente](#elementos-del-ambiente)
    - [Interfaces](#interfaces)
    - [Restricciones ambientales](#restricciones-ambientales)
    - [Supuestos y dependencias externas](#supuestos-y-dependencias-externas)
    - [Trazabilidad](#trazabilidad)
  - [Modelo de contexto](#modelo-de-contexto)
    - [Descripción de actores y sistemas externos](#descripción-de-actores-y-sistemas-externos)
    - [Flujos principales](#flujos-principales)
  - [Características de alto nivel del sistema](#características-de-alto-nivel-del-sistema)
    - [Características funcionales de alto nivel](#características-funcionales-de-alto-nivel)
    - [Características no funcionales de alto nivel](#características-no-funcionales-de-alto-nivel)
    - [Trazabilidad con requerimientos](#trazabilidad-con-requerimientos)
  - [Modelo CRC](#modelo-crc)
    - [Identificación de clases candidatas](#identificación-de-clases-candidatas)
    - [Tarjetas CRC](#tarjetas-crc)
    - [Relación entre clases](#relación-entre-clases)
    - [Trazabilidad con características y requerimientos](#trazabilidad-con-características-y-requerimientos)
  - [Modelo de Dominio](#modelo-de-dominio)
  - [Diccionario de datos](#diccionario-de-datos)
    - [Respuestas Quiz:](#respuestas-quiz)
    - [Perfil Semilla:](#perfil-semilla)
    - [Canción:](#canción)
    - [Playlist:](#playlist)
  - [Especificación de requerimientos](#especificación-de-requerimientos)
    - [Especificación detallada de requerimientos funcionales](#especificación-detallada-de-requerimientos-funcionales)
    - [Especificación de requerimientos no funcionales y restricciones](#especificación-de-requerimientos-no-funcionales-y-restricciones)
  - [Modelo de comportamiento](#modelo-de-comportamiento)
  - [Algoritmos](#algoritmos)
  - [Flujo de navegación usando IU](#flujo-de-navegación-usando-iu)
- [**MODELO DE DISEÑO**](#modelo-de-diseño)
  - [Definición del estilo arquitectónico](#definición-del-estilo-arquitectónico)
    - [Estilo arquitectónico seleccionado](#estilo-arquitectónico-seleccionado)
    - [Justificación del estilo arquitectónico](#justificación-del-estilo-arquitectónico)
  - [Modelo de objetos](#modelo-de-objetos)
    - [Descripción](#descripción)
  - [Modelo de Robustez](#modelo-de-robustez)
    - [Descripción](#descripción-1)
  - [Modelo de interacción/dinámico](#modelo-de-interaccióndinámico)
    - [Descripción](#descripción-2)
  - [Clases de software](#clases-de-software)
    - [Descripción](#descripción-3)
    - [Clases de dominio](#clases-de-dominio)
    - [Servicios e infraestructura](#servicios-e-infraestructura)
    - [Clases de control](#clases-de-control)
    - [Clases de la capa de presentación](#clases-de-la-capa-de-presentación)
    - [Catálogo de clases y trazabilidad](#catálogo-de-clases-y-trazabilidad)
    - [Supuestos de diseño](#supuestos-de-diseño)
  - [Definición de componentes de software](#definición-de-componentes-de-software)
    - [Descripción](#descripción-4)
    - [Vista general del sistema](#vista-general-del-sistema)
    - [Componentes del backend](#componentes-del-backend)
    - [Catálogo de componentes](#catálogo-de-componentes)
    - [Interfaz REST de la API](#interfaz-rest-de-la-api)
  - [Modelo de despliegue](#modelo-de-despliegue)
    - [Descripción](#descripción-5)
    - [Diagrama de despliegue](#diagrama-de-despliegue)
    - [Nodos y artefactos](#nodos-y-artefactos)
    - [Rutas de comunicación](#rutas-de-comunicación)
    - [Ambientes de despliegue](#ambientes-de-despliegue)
    - [Consideraciones de seguridad y calidad](#consideraciones-de-seguridad-y-calidad)

---

## PLANEACIÓN

### Introducción:

La música, más allá de su dimensión estética, constituye una de las formas más inmediatas de exploración sensorial y de construcción de identidad personal. En la era de la sobreabundancia de catálogos digitales, paradójicamente, el oyente enfrenta una dificultad creciente: encontrar aquello que aún no sabe que le gusta. Los algoritmos tradicionales, optimizados para la retención y no para la curiosidad, tienden a reforzar gustos preexistentes y a encapsular al usuario en burbujas de recomendación cada vez más estrechas. Es en esta tensión donde nace FindMus, una propuesta que apuesta por lo contrario: un sistema que, a partir de una interacción mínima y deliberadamente breve, amplíe el horizonte musical del usuario en lugar de clonarlo.

El presente documento constituye el expediente de análisis y diseño del sistema FindMus, elaborado en el marco de la asignatura de Análisis y Diseño de Sistemas de la carrera de Ingeniería en Inteligencia Artificial de la ESCOM-IPN. Lejos de ser una recopilación descriptiva de decisiones técnicas, este trabajo documenta el razonamiento que sostiene cada elección: desde la formulación del problema y la definición del alcance, hasta la especificación de requerimientos, el modelado del comportamiento del sistema y la definición de su arquitectura. El hilo conductor es una pregunta de ingeniería: ¿cómo traducir una intención de descubrimiento musical en un flujo de software simple, rápido y confiable?

Para responderla, el documento se organiza en tres grandes bloques que reflejan el ciclo de vida clásico del desarrollo de software. El primero, Planeación, establece la propuesta de valor, los objetivos, la metodología Scrum con sus sprints, la arquitectura preliminar, el diagrama de contexto y el cronograma. El segundo, Requerimientos, formaliza la visión del producto, los requerimientos funcionales y no funcionales, los actores, las reglas del negocio, el Product Backlog con historias de usuario y criterios de aceptación, y el tablero de trabajo por sprints. El tercero, Modelos de Análisis y Diseño, profundiza en el modelo de ambiente y contexto, las características de alto nivel, el modelo CRC, el diccionario de datos, la especificación de requerimientos, los modelos de comportamiento, los algoritmos, el flujo de navegación, el estilo arquitectónico, el modelo de objetos, el modelo de robustez, el modelo de interacción, las clases y componentes de software, y el modelo de despliegue.

En conjunto, este documento no solo describe qué se desea construir, sino que justifica cómo se analiza, se decide y se valida una solución de software. FindMus se concibe así como un ejercicio académico riguroso y, al mismo tiempo, como una propuesta con sentido: devolver al oyente la posibilidad de sorprenderse con la música que aún no conoce.

### Propuesta:

Una aplicación web que pueda conocer al usuario mediante un quiz para familiarizarse con sus gustos musicales. Una vez se familiariza con el gusto musical del usuario, la app arroja una recomendación, una canción, que puede quedarse solo ahí, o expandir la experiencia, arrojando una playlist similar a los gustos del usuario.

### Objetivo General:

Desarrollar una aplicación web que recomiende música que pueda expandir los gustos y conocimiento musical de los usuarios con el objetivo de maximizar o expandir la experiencia sensorial.

### Objetivos específicos:

- Analizar y clasificar los perfiles musicales mediante un cuestionario interactivo (quiz) breve que recopile los géneros, ritmos y preferencias clave del usuario.
- Diseñar e implementar el motor de recomendación simplificado (utilizando reglas de asociación o la integración con una API externa como Spotify Web API o Last.fm) para identificar canciones y listas afines al perfil detectado.
- Desarrollar una interfaz de usuario web intuitiva y responsiva que guíe al usuario de forma fluida desde el quiz hasta la recomendación individual y la opción de expandir la playlist.
- Validar la precisión de las recomendaciones y la experiencia de usuario mediante pruebas funcionales con un grupo piloto para asegurar que el contenido sugerido realmente amplíe su espectro musical.

### Metodología

Metodología Scrum Ágil.

Se harán sprints cortos, entre 1 y 2 semanas (posiblemente una para agilizar tiempos):

- Sprint 1 (Análisis y Prototipado): Definición del Backlog, diagramas de contexto/dominio y diseño de las maquetas de la interfaz (UI).
- Sprint 2 (Desarrollo del Core): Implementación del quiz e integración con la API externa (Spotify/Last.fm).
- Sprint 3 (Expansión y Cierre): Reproducción/Embed de la playlist, pruebas de aceptación y ajuste final de la documentación.

### Arquitectura del proyecto

FindMus utilizará una arquitectura web cliente-servidor organizada en capas, con separación entre la interfaz de usuario, la lógica de negocio y el acceso a servicios externos. El cliente web permitirá responder el cuestionario, visualizar recomendaciones y consultar el historial musical. El servidor procesará las respuestas, determinará el perfil musical del usuario, ejecutará el motor de recomendación y gestionará las solicitudes hacia la API del proveedor musical.

La aplicación se integrará con un servicio externo, como Spotify Web API o Last.fm, para obtener información de canciones, artistas, portadas y listas de reproducción, según las capacidades y permisos del proveedor seleccionado. Además, conservará las recomendaciones anteriores en el almacenamiento local del navegador (localStorage) para construir una playlist histórica, sin necesidad de una base de datos en el servidor.

La arquitectura propuesta se divide en cuatro niveles del modelo C4: diagrama de contexto del sistema, diagrama de contenedores, diagrama de componentes y diagrama de código. Cada nivel permite observar la solución desde una perspectiva diferente, desde la interacción con actores externos hasta la organización interna de las clases.

**Nivel 1: Diagrama de contexto del sistema**

Este nivel muestra a FindMus como un único sistema y representa a las personas y servicios externos con los que interactúa. No se incluyen detalles de su implementación interna.

Equipo de desarrollo: construye, prueba, despliega y mantiene la aplicación.

Profesora y evaluadores: verifican que la solución cumpla los requerimientos funcionales, no funcionales y académicos.

La interacción con el proveedor musical se realiza desde el servidor, no directamente desde el navegador. Esto permite centralizar las reglas de negocio y proteger las credenciales privadas de la API.

**Nivel 2: Diagrama de contenedores**

En C4, un contenedor es una unidad ejecutable o un almacén de datos, no necesariamente un contenedor Docker. Para FindMus se proponen dos contenedores principales de software (interfaz web y API REST) y un servicio externo.

Expone los endpoints REST, recibe las respuestas del quiz, construye el perfil musical, ejecuta el motor de recomendación, consulta al proveedor externo y devuelve los resultados al navegador, que los conserva en el historial local. También gestiona los errores y los tiempos de espera de los servicios externos.

**Nivel 3: Diagrama de componentes**

Este nivel descompone el backend de FindMus en componentes lógicos y muestra cómo colaboran para atender una solicitud. La separación propuesta facilita implementar el proyecto por módulos durante los sprints de Scrum.

La lógica de recomendación debe mantenerse separada de la integración con Spotify o Last.fm. Así, el equipo puede modificar las reglas de selección o cambiar de proveedor sin tener que rehacer la interfaz ni toda la lógica de negocio.

Para cumplir el objetivo de ampliar los gustos musicales, el motor no debería limitarse a seleccionar la canción más parecida a las preferencias. Puede combinar dos criterios: afinidad con el perfil y novedad musical. De esta manera, la recomendación conserva relación con los gustos del usuario, pero también introduce artistas, épocas o estilos que quizá no conoce.

**Nivel 4: Diagrama de código**

El cuarto nivel muestra cómo se puede organizar el código interno del backend. En este caso, se propone utilizar clases y módulos de JavaScript organizados por responsabilidad. No significa que todo deba implementarse con clases de ES6; pueden utilizarse funciones y módulos cuando sean más sencillos.

### Diagrama de contexto

![Diagrama de contexto de FindMus](.github/assets/image3.png)

### Cronograma

![Cronograma de actividades FindMus](.github/assets/image4.png)

---

## REQUERIMIENTOS

### Historial de revisiones:

| Fecha | Version | Descripción | Autor(es) |
| --- | --- | --- | --- |
| 21/09/2026 | `<1.0>` | Formulación inicial del proyecto | Jose Antonio y Minerva |
| 22/09/2026 | `<1.1>` | Complementación de documentación y y creación de repositorio en GitHub | Jose Antonio,Saul e Iokebed |
|  | `<1.2>` |  |  |
|  |  |  |  |

### Visión del producto:

Para oyentes de música que buscan descubrir nuevos temas y ampliar su repertorio, que están cansados de las sugerencias repetitivas de los algoritmos tradicionales o no saben qué escuchar, FindMus es una aplicación web interactiva de recomendación musical que evalúa el gusto y estado de ánimo del usuario mediante un cuestionario corto para sugerirle canciones y playlists afines que expandan su experiencia sensorial.

A diferencia de un reproductor masivo complejo (como Spotify completo), nuestro producto ofrece un flujo ultraligero y directo: responder un quiz rápido, recibir un tema recomendado y la opción de explorar/escuchar una lista similar vía un reproductor embebido.

### Requerimientos de software:

#### Requerimientos Funcionales (RF)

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

#### Requerimientos No Funcionales (RNF)

**RNF-01: Usabilidad y Simplicidad**

La interfaz web debe ser responsiva (adaptable a dispositivos móviles y de  escritorio) y permitir completar el quiz y obtener la recomendación en menos de 2 minutos.

**RNF-02: Rendimiento / Tiempo de Respuesta**

La generación de la recomendación desde que se envía el quiz hasta que se despliega en pantalla no debe exceder los 5 segundos.

**RNF-03: Mantenibilidad e Integración**

El sistema se conectará a la API pública de un proveedor de música (p. ej. Spotify Web API / Last.fm) consumiendo servicios en formato JSON.

**RFX-01: Protección de copyright.**

Asimismo, la aplicación deberá identificar y atribuir correctamente a los artistas, compositores, intérpretes y demás titulares de derechos cuando corresponda, evitando presentar contenido protegido como propiedad de la aplicación o de sus desarrolladores.

### Definición de Stakeholders:

- Usuarios Finales (Oyentes): Personas que buscan descubrir música de forma rápida sin configurar cuentas complejas.
- Equipo de Desarrollo (Us): Diseñadores y desarrolladores encargados de la implementación, despliegue y mantenimiento.
- Profesora / Evaluadores: Stakeholders académicos que validan que el sistema cumpla con la metodología de ingeniería de software.

### Definición de actores:

| Actor Externo | Funciones Principales |
| --- | --- |
| Usuario Visitante (Usuario Final) | Interactuar con la aplicación Web |
| Sistema de Streaming (Spotify, Apple Music,etc) | Proveer de un Catálogo musical |

![Diagrama de actores del sistema FindMus](Requerimientos/images/image5.png)

### Reglas del negocio:

En FindMus, las decisiones responden a la naturaleza del producto, a las restricciones impuestas por los servicios externos que consume y a la relación que se busca establecer con el usuario. El quiz debe completarse en su totalidad para que el motor pueda calcular una recomendación válida; la playlist solo tiene sentido si existen suficientes canciones afines que la justifiquen; la reproducción depende de lo que el proveedor externo permita. Cada una de estas afirmaciones constituye una regla de negocio: una restricción o definición que estructura el comportamiento del sistema y que, por su carácter transversal, se referencia desde múltiples artefactos del proyecto.

Siguiendo el enfoque ágil propuesto por Ambler, las reglas se presentan en dos niveles de detalle: un resumen que permite una consulta rápida, y una ficha detallada para aquellas reglas cuya complejidad o impacto justifica una descripción ampliada.

| ID | REGLA DE NEGOCIO |
| --- | --- |
| RN101 | Un usuario visitante puede completar el quiz y obtener una recomendación sin autenticarse |
| RN102 | Todas las preguntas del quiz deben responderse para que el motor calcule una recomendación válida |
| RN103 | Cada ejecución del quiz produce exactamente una canción principal recomendada |
| RN104 | La playlist solo se genera si la API externa devuelve al menos 5 canciones afines a la semilla seleccionada |
| RN105 | La reproducción dentro de la aplicación se limita a las capacidades del widget embebido del proveedor externo |
| RN106 | Los datos capturados en el quiz no se persisten más allá de la sesión del navegador del usuario |
| RN107 | La playlist debe derivarse de la canción principal, utilizada como semilla |
| RN108 | Si la API externa no responde o devuelve un error, el sistema debe informar al usuario y ofrecer reintentar la operación |
| RN109 | Tabla de conversión de respuestas del quiz a etiquetas semilla (género, energía,época y mood ) |

**Reglas de negocio detalladas**

| Campo | Contenido |
| --- | --- |
| Nombre | Acceso de usuario visitante al quiz y a la recomendación |
| Identificador | RN101 |
| Descripción | Cualquier usuario puede acceder al cuestionario y obtener una recomendación de canción principal sin necesidad de registrarse ni iniciar sesión. La autentificación no es un requisito para ninguna funcionalidad de flujo principal de FindMus. Si en el futuro se incorporan funciones que requieran sesión (por ejemplo guardar playlist o historial), estas deberán residir en un módulo separado y no condicionar el flujo principal |
| Ejemplo | Un visitante entra por primera vez en FindMus, responde las preguntas del quiz y recibe su recomendación sin haber creado una cuenta ni haberse autenticado con ningún proveedor externo |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto sección “Reglas de Negocio” |
| Reglas relacionadas | RN106, HU-01 |
| Historial de revisiones | 21/09/2026 – v1.0 – Formulación inicial (José Antonio, Minerva)<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Completitud del quiz para el cálculo de la recomendación. |
| Identificador | RN102 |
| Descripción | El motor de recomendación solo puede ejecutarse cuando el usuario ha respondido la totalidad de las preguntas del cuestionario (entre 3 y 5, según la versión vigente). Si existe al menos una pregunta sin responder, el sistema debe impedir el envío, resaltar la pregunta faltante y solicitar su respuesta antes de continuar. Una vez registradas todas las respuestas, el sistema las procesa y calcula una recomendación. |
| Ejemplo | Si un usuario responde las preguntas 1, 2 y 3, pero deja la pregunta 4 ("¿Cómo descubres música nueva?") sin marcar, al presionar "Obtener recomendación" el sistema no genera la canción principal y muestra el mensaje "Falta responder la pregunta 4". |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN103, RN109, HU-01. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva)<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Generación de una única canción principal por ejecución del quiz. |
| Identificador | RN103 |
| Descripción | Cada vez que el usuario completa el cuestionario y solicita una recomendación, el sistema debe producir exactamente una canción principal. No se muestran múltiples opciones iniciales ni se deja la selección al azar del usuario: el motor calcula una sola sugerencia a partir de las etiquetas semilla derivadas de sus respuestas. |
| Ejemplo | Un usuario completa el quiz y recibe "Bohemian Rhapsody – Queen" como única recomendación principal, acompañada de los botones "Expandir Playlist" y "Repetir Quiz". No aparece una lista de tres o cinco canciones candidatas. |
| Fuente | RF-02 del documento base: "seleccionar y mostrar una canción principal recomendada". Inferencia directa del requerimiento funcional. |
| Reglas relacionadas | RN102, RN104, RN109, HU-02 |
| Historial de revisiones | 21/09/2026 — v1.0 — Derivada del RF-02 del documento base.<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Criterio mínimo para la expansión a playlist. |
| Identificador | RN104 |
| Descripción | Una recomendación individual solo podrá expandirse a una playlist si el servicio de la API externa retorna al menos 5 canciones afines a la semilla seleccionada. Si el número de canciones devueltas es menor, el sistema no genera la playlist y muestra un mensaje informativo al usuario. |
| Ejemplo | El usuario recibe como recomendación principal una canción del género "post-punk". Al pulsar "Expandir Playlist", la API devuelve solo 3 canciones similares; el sistema informa que no fue posible generar la playlist y sugiere reiniciar el quiz. |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN103, RN107, RN108, HU-03. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Reproducción supeditada al widget embebido. |
| Identificador | RN105 |
| Descripción | La reproducción de audio dentro de FindMus estará supeditada a los fragmentos permitidos por el widget embebido del proveedor externo (por ejemplo, previsualizaciones de 30 segundos, o el reproductor embed completo cuando el usuario ha iniciado sesión en dicho proveedor). FindMus no aloja ni distribuye archivos de audio propios. |
| Ejemplo | Un usuario sin sesión en Spotify escucha una previsualización de 30 segundos de la canción recomendada; un usuario con sesión iniciada puede escuchar el tema completo a través del mismo widget. |
| Fuente | Definición del producto FindMus, acordada por el equipo de desarrollo. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN104, RN108, HU-04. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | No persistencia de respuestas del cuestionario. |
| Identificador | RN106 |
| Descripción | Las respuestas capturadas durante el quiz no se almacenan en ningún servidor ni en servicios de terceros más allá de la sesión del navegador del usuario. Al cerrar la pestaña o reiniciar el quiz, las respuestas previas se descartan. |
| Ejemplo | Un usuario completa el quiz, recibe su recomendación y cierra el navegador. Al volver a abrir FindMus, el cuestionario aparece vacío y no hay registro de sus respuestas anteriores. |
| Fuente | Política de privacidad del producto FindMus. Documento base del proyecto, sección "Reglas del negocio". |
| Reglas relacionadas | RN101, HU-05. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | La playlist se deriva de la canción principal como semilla. |
| Identificador | RN107 |
| Descripción | La lista de reproducción expandida debe construirse tomando como referencia la canción principal recomendada, utilizada como semilla (seed) para consultar a la API externa. No es válido generar una playlist a partir de las respuestas crudas del quiz ni de una canción distinta a la recomendada. |
| Ejemplo | Si la recomendación principal es una canción de post-punk, la playlist se genera consultando a la API por temas similares a esa canción específica, no por el género o el mood declarados por el usuario en el quiz. |
| Fuente | RN-02 del documento base, que menciona explícitamente la "semilla (seed) seleccionada". Inferencia directa de la regla y del RF-03. |
| Reglas relacionadas | RN103, RN104, RN109, HU-03 |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Manejo de fallos en la comunicación con la API externa. |
| Identificador | RN108 |
| Descripción | Si la API externa de música no responde, devuelve un error o excede el tiempo de espera definido (3 segundos según RNF-02), el sistema debe informar al usuario mediante un mensaje claro y ofrecer la opción de reintentar la operación sin perder las respuestas del quiz. |
| Ejemplo | El usuario completa el quiz y presiona "Obtener recomendación". La API de Spotify devuelve un error 503; el sistema muestra "No pudimos conectar con el servicio de música. Intenta de nuevo" y conserva las respuestas seleccionadas. |
| Fuente | Requerimiento no funcional RNF-02 y RNF-03 del documento base del proyecto. |
| Reglas relacionadas | RN104, RN105, HU-02, HU-03. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

| Campo | Contenido |
| --- | --- |
| Nombre | Conversión de respuestas del quiz a etiquetas semilla. |
| Identificador | RN109 |
| Descripción | Cada opción de respuesta del cuestionario se asocia a una o más etiquetas de género, energía, época y estado de ánimo. La combinación de las etiquetas resultantes constituye la semilla que se envía al motor de recomendación y a la API externa. La tabla de conversión es única y se mantiene en un solo artefacto para evitar discrepancias. |
| Ejemplo | Si el usuario elige "Sintética y brillante", "80's" y "Fiesta y baile despreocupado", las etiquetas resultantes podrían ser: género = synth-pop, época = 1980s, energía = alta, mood = festivo. |
| Fuente | Definición del producto FindMus. Documento base del proyecto, secciones "Requerimientos funcionales" y "Reglas del negocio". |
| Reglas relacionadas | RN102, RN103, RN107, HU-01, HU-02. |
| Historial de revisiones | 21/09/2026 — v1.0 — Formulación inicial (José Antonio, Minerva).<br>22/09/2026 – v1.1 – Complementación de documentación y derivados (José Antonio, Saúl y Iokebed) |

### Gestión del proyecto:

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

#### Tablero de requerimientos.

El Tablero de Requerimientos organiza el trabajo en tres Sprints de una semana cada uno, siguiendo la metodología Scrum definida para el proyecto. Cada columna representa un corte funcional (Slice) que agrupa las historias y tareas correspondientes a esa etapa.

**TABLERO DE REQUERIMIENTOS**

| Sprint 1: Diseño y Arquitectura | Sprint 2: Core/Base | Sprint 3: Expansión y cierre |
| --- | --- | --- |
| HU-01 (Diseño IU del Quiz)<br>HU-02 (Maquetación vista Resultado) | HU-01 (Lógica JS del Quiz)<br>HU-02 (Conexión con API de música)<br>HU-05 (Botón de reiniciación) | HU-03 (Lógica de la playlist en la API)<br>HU-04 (Integración del Widget de reproducción)<br>Pruebas de usabilidad y ajuste visual (CSS) |

---

## MODELO DE ANÁLISIS

### Modelo de ambiente

El modelo de ambiente identifica y describe los elementos externos que interactúan con FindMus, así como las interfaces y restricciones que estos imponen al sistema. Su objetivo es delimitar la frontera del sistema, es decir, qué es responsabilidad de FindMus y qué pertenece a su entorno, y servir como base para el modelo de contexto y para la especificación de requerimientos. Este modelo es consistente con la arquitectura descrita en la sección de Planeación y con la tabla de actores.

![Figura 1. Diagrama de ambiente del sistema FindMus](ModAnalisis/images/image6.png)

#### Elementos del ambiente

A partir del diagrama anterior, se identifican cinco elementos que constituyen el ambiente del sistema. La siguiente tabla describe cada uno, especificando su naturaleza y el tipo de interacción que mantiene con FindMus.

| Elemento | Tipo | Descripción | Interacción con FindMus |
| --- | --- | --- | --- |
| Usuario Visitante | Actor primario | Oyente que busca descubrir música sin autenticarse (RN101) | Responde quiz, recibe recomendación, expande playlist, reinicia quiz |
| API Spotify/Last.fm | Sistema externo | Proveedor de catálogo musical y reproductor embebido | Provee canciones, artistas, portadas, URIs de reproducción |
| Equipo de Desarrollo | Actor de soporte | Diseñadores y desarrolladores del proyecto | Construye, prueba, despliega y mantiene la aplicación |
| Profesora / evaluadores | Actor de validación | Stakeholders académicos | Validan el cumplimiento metodológico y funcional |
| Navegador Web | Canal de interacción | Entorno de ejecución del cliente | Ejecuta la interfaz responsiva (RNF-01) |

#### Interfaces

Conocer los elementos del ambiente no es suficiente; es necesario especificar qué información fluye entre ellos. La siguiente tabla detalla las entradas y salidas de cada elemento externo, así como el protocolo o formato en el que se realiza el intercambio.

| Elemento externo | Entrada a FindMus | Salida de FindMus | Formato/Protocolo |
| --- | --- | --- | --- |
| Usuario Visitante | Respuestas del quiz, clics en botones. | Preguntas del quiz, canción recomendada, playlist, mensajes de error. | HTTP/HTTPS (navegador). |
| API Spotify/Last.fm | JSON con canciones, artistas, portadas, URIs. | Consultas de búsqueda y solicitudes de metadatos. | REST/JSON (RNF-03). |
| Equipo de Desarrollo | Código, configuraciones, credenciales. | Logs, métricas, documentación. | Repositorio Git, CI/CD. |
| Profesora/Evaluadores | Criterios de evaluación, retroalimentación. | Documentación, demostraciones, resultados. | Entrega académica |

#### Restricciones ambientales

El entorno no solo provee datos, también impone límites. Las siguientes restricciones provienen de las reglas de negocio y condicionan el comportamiento del sistema; se listan a continuación junto con su origen y la implicación que tienen para FindMus.

| Restricción ambiental | Origen | Implicación para FindMus |
| --- | --- | --- |
| La playlist solo se genera si la API devuelve ≥ 5 canciones afines. | RN104 | Dependencia de la disponibilidad del catálogo externo. |
| La reproducción se limita al widget embebido del proveedor. | RN105 | FindMus no aloja audio propio. |
| Si la API falla, el sistema debe informar y ofrecer reintentar. | RN108 | El ambiente puede fallar; el sistema debe ser resiliente. |
| Los datos del quiz no se persisten más allá de la sesión. | RN106 | Límite de privacidad impuesto por el diseño. |
| Obligación de atribuir derechos de autor. | RFX-01 | Restricción legal del entorno. |
| El usuario visitante no requiere autenticación. | RN101 | El flujo principal no depende de sesión. |

#### Supuestos y dependencias externas

S-01. El usuario tiene acceso a un navegador web moderno con conexión a una red de internet estable.

S-02. La API de Spotify o Last.fm está disponible y responde en tiempos compatibles con el RNF-02.

S-03. El equipo cuenta con credenciales válidas para la API externa, gestionadas en el servidor.

S-04. El proveedor permite el uso de widget embebido conforme a sus términos.

S-05. El usuario comprende el idioma español.

#### Trazabilidad

Finalmente, para garantizar que el modelo de ambiente no sea un artefacto aislado, la siguiente tabla vincula cada elemento del entorno con los requerimientos y reglas de negocio que lo justifican.

| Elemento del ambiente | RF relacionado | RNF relacionado | RN relacionada |
| --- | --- | --- | --- |
| Usuario Visitante | RF-01, RF-02, RF-03, RF-04 | RNF-01 | RN101, RN102, RN103 |
| API Spotify/Last.fm | RF-02, RF-03 | RNF-02, RNF-03 | RN104, RN105, RN108 |
| Equipo de Desarrollo | Todos | RNF-03 | — |
| Profesora/Evaluadores | Todos | — | — |

### Modelo de contexto

El modelo de contexto presenta a FindMus como un sistema único (caja negra) y muestra las relaciones de alto nivel con las personas y sistemas externos que interactúan con él. A diferencia del modelo de ambiente, este se enfoca en la vista estructural del sistema según el Nivel 1 del modelo C4, y sirve como punto de partida para el diagrama de contenedores (Nivel 2).

El modelo C4 propone cuatro niveles de abstracción; el primero de ellos es el diagrama de contexto. En esta vista, FindMus se representa como una caja única, y solo se muestran las relaciones con los actores y sistemas externos, ocultando deliberadamente la complejidad interna de la aplicación.

![Figura 2. Diagrama de contexto del sistema FindMus (C4 Nivel 1)](ModAnalisis/images/image7.png)

#### Descripción de actores y sistemas externos

El diagrama anterior se complementa con la siguiente descripción de cada elemento, siguiendo la nomenclatura estándar de C4 para identificar personas, sistemas de software y sistemas externos.

| Elemento | Tipo C4 | Descripción | Responsabilidad en el contexto |
| --- | --- | --- | --- |
| Usuario Visitante | Person | Oyente sin autenticación. | Inicia el flujo: responde quiz, recibe recomendación. |
| FindMus | Software System | Aplicación web cliente-servidor. | Procesa quiz, genera recomendación, gestiona playlist. |
| API Spotify / Last.fm | External System | Proveedor de catálogo musical. | Suministra canciones, metadatos y reproductor. |
| Equipo de Desarrollo | Person (stakeholder) | Diseñadores y desarrolladores. | Construye, despliega y mantiene. |
| Profesora / Evaluadores | Person (stakeholder) | Académicos. | Valida cumplimiento metodológico. |

#### Flujos principales

Se describen a continuación los tres flujos de interacción más importantes del sistema en su contexto.

- Flujo 1. Descubrimiento musical: El usuario Visitante accede a FindMus desde su navegador, responde el quiz de 3 a 5 preguntas y envía sus respuestas. FindMus procesa las respuestas, consulta la API de Spotify/Last.fm, calcula una canción principal y la muestra al usuario.
- Flujo 2. Historial: Cada recomendación generada se guarda en el almacenamiento local del navegador. El usuario puede consultar su historial y generar una playlist con recomendaciones previas (RF-05).
- Flujo 3. Soporte y validación: El Equipo de Desarrollo mantiene la aplicación y despliega nuevas versiones. La Profesora/Evaluadores revisan el cumplimiento de los requerimientos.

### Características de alto nivel del sistema

Las características de alto nivel sintetizan el comportamiento esperado de FindMus desde una perspectiva funcional y no funcional, agrupando los requerimientos en áreas coherentes del sistema. Su objetivo es servir como puente entre el modelo de contexto y los modelos de análisis detallados (CRC, diccionario de datos, comportamiento).

#### Características funcionales de alto nivel

Las características funcionales agrupan los cinco requerimientos funcionales de FindMus (RF-01 a RF-05) en áreas coherentes del comportamiento del sistema. Cada característica representa una capacidad completa del producto, no una operación aislada.

| ID | Característica funcional | Descripción de alto nivel | RF / RN relacionados |
| --- | --- | --- | --- |
| CF-01 | Perfilado musical | El sistema presenta un quiz de 3 a 5 preguntas, valida que todas estén respondidas y traduce las respuestas en un perfil musical formado por etiquetas semilla. | RF-01; RN102, RN109 |
| CF-02 | Recomendación individual | A partir del perfil, el sistema consulta el catálogo del proveedor y selecciona exactamente una canción principal combinando afinidad y novedad. | RF-02; RN103, RN109 |
| CF-03 | Expansión a playlist | Desde la canción principal, el usuario puede generar una playlist de al menos cinco canciones afines; si no hay suficientes, el sistema se lo informa. | RF-03; RN104, RN107 |
| CF-04 | Reinicio del flujo | El usuario puede reiniciar el quiz y obtener una nueva recomendación sin autenticarse. | RF-04; RN101 |
| CF-05 | Historial de recomendaciones | Cada recomendación generada se registra (solo metadatos de la canción) y puede consultarse o convertirse en una playlist histórica. | RF-05; RN106 |

#### Características no funcionales de alto nivel

Las características no funcionales describen cómo debe comportarse FindMus en cuanto a calidad, restricciones y cumplimiento. Se derivan de los requerimientos no funcionales (RNF-01 a RNF-03), de RFX-01 y de las reglas de negocio asociadas.

| ID | Característica no funcional | Descripción de alto nivel | RNF / RN relacionados |
| --- | --- | --- | --- |
| CNF-01 | Usabilidad y simplicidad | La interfaz debe ser responsiva y permitir completar el quiz y obtener la recomendación en menos de dos minutos. | RNF-01, RN101 |
| CNF-02 | Rendimiento | La generación de la recomendación no debe exceder los cinco segundos desde el envío del quiz. | RNF-02 |
| CNF-03 | Mantenibilidad e integración | El sistema consume servicios en formato JSON y mantiene separada la lógica de recomendación de la integración con el proveedor musical. | RNF-03 |
| CNF-04 | Cumplimiento legal | La aplicación atribuye correctamente a artistas, compositores e intérpretes, y no presenta contenido protegido como propio. | RFX-01 |
| CNF-05 | Privacidad de datos | Los datos capturados en el quiz no se persisten más allá de la sesión del navegador. | RN106 |
| CNF-06 | Resiliencia ante fallos | Si la API externa falla, el sistema informa al usuario y ofrece reintentar la operación. | RN108 |

#### Trazabilidad con requerimientos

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

### Modelo CRC

El modelo CRC (Class–Responsibility–Collaboration) identifica las clases que componen el sistema FindMus, sus responsabilidades y las colaboraciones necesarias para cumplirlas. Se utiliza como herramienta de análisis previa al modelo de objetos y es consistente con las características de alto nivel, los requerimientos funcionales y las reglas de negocio.

#### Identificación de clases candidatas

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

#### Tarjetas CRC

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

#### Relación entre clases

Las tarjetas CRC se complementan con un diagrama de colaboración que muestra las relaciones principales entre las clases. En él se identifican relaciones de composición (el Quiz contiene Preguntas), agregación (la Playlist contiene Canciones), dependencia (el Motor produce una Canción) y asociación (el Historial se comunica con el Repositorio).

![Figura 3. Diagrama CRC del sistema FindMus](ModAnalisis/images/image8.png)

#### Trazabilidad con características y requerimientos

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

### Modelo de Dominio

En esta parte representamos los principales conceptos que intervienen en el proceso de descubrimiento y recomendación musical, así como las relaciones que existen entre ellos. Su propósito es establecer una representación conceptual del sistema, identificando las entidades, características y las debidas asociaciones necesarias para cumplir con los requerimientos funcionales.

Este modelo se construye a partir de las clases candidatas identificadas en el Modelo CRC, las reglas de negocio y el Diccionario de Datos. Se centra en los elementos relacionados con el cuestionario musical, la construcción del perfil del usuario, la recomendación de canciones y la generación de playlists.

#### Identificación de entidades y conceptos del dominio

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

#### Relaciones entre los elementos del dominio

- Quiz – Pregunta: un quiz está compuesto por un conjunto de entre 3 y 5 preguntas. Estas deben responderse en su totalidad para continuar con la generación de una recomendación (RN102).
- Pregunta – Respuesta: cada pregunta puede tener diferentes opciones de respuesta, de las cuales el usuario selecciona una durante la ejecución del cuestionario.
- Respuesta – PerfilMusical: las respuestas seleccionadas se procesan mediante la tabla de conversión definida en la regla RN109 para construir el perfil musical.
- PerfilMusical – EtiquetaSemilla: el perfil contiene las etiquetas y parámetros normalizados que describen las preferencias musicales del usuario y sirven como referencia para el motor de recomendación.
- MotorRecomendacion – Cancion: el motor utiliza el perfil musical para consultar canciones candidatas y seleccionar exactamente una canción principal por ejecución del quiz (RN103).
- Cancion – Playlist: una canción principal puede utilizarse como semilla para generar una playlist con canciones afines. Para que la lista sea válida debe contener al menos cinco canciones (RN104 y RN107).
- Cancion – Historial: cada recomendación principal genera un registro con los metadatos de la canción para permitir su consulta posterior mediante el historial (RF-05).
- Historial – Playlist: las recomendaciones registradas pueden utilizarse para construir una playlist histórica, reuniendo las canciones obtenidas anteriormente.

#### Reglas y restricciones del dominio

El modelo considera las siguientes restricciones que determinan la relación entre sus elementos:

- El usuario puede utilizar el cuestionario sin necesidad de autenticarse (RN101).
- Todas las preguntas deben tener una respuesta antes de generar una recomendación (RN102).
- Cada ejecución del quiz produce una sola canción principal (RN103).
- Una playlist derivada requiere un mínimo de cinco canciones afines (RN104).
- Las respuestas del quiz y el perfil musical no deben persistirse más allá de la sesión del navegador (RN106).
- La canción principal debe utilizarse como semilla para generar la playlist derivada (RN107).
- Los metadatos de las canciones deben conservar la atribución correspondiente al proveedor y a sus titulares de derechos (RFX-01).

#### Representación gráfica del dominio

![Representación gráfica del dominio de FindMus](ModAnalisis/images/image9.png)

### Diccionario de datos

El presente Diccionario de Datos de FindMus, define las estructuras de datos lógicas independientes de la implementación física y será sometido a refinamiento durante la etapa de Diseño una vez concretado el esquema final de respuestas de la API externa y el algoritmo de ponderación.

#### Respuestas Quiz:

Representa las selecciones crudas ingresadas por el usuario visitante al responder el cuestionario de 5 preguntas (referenciado en RF-01 y RN102). Se almacena únicamente de forma efímera en memoria/sesión (RN106).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Quiz_id | String | UUID v4 (36 caracteres) | Cadena alfanumerica | Identificador temporal de la ejecución actual del quiz en el navegador |
| Resp_tex | Char/string | 1 caracter | A, B, C, D | Respuesta a pregunta 1. Obligatorio (RN102). |
| Resp_ep | Char/string | 1 caracter | A, B, C, D, E, F, G | Respuesta a pregunta 2. Obligatorio (RN102). |
| Resp_val | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 3. Obligatorio (RN102). |
| Resp_desc | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 4. Obligatorio (RN102). |
| Resp_rec | Char/string | 1 caracter | A, B, C, D, E | Respuesta a pregunta 5. Obligatorio (RN102). |

#### Perfil Semilla:

Representa el objeto intermedio generado tras aplicar la tabla de conversión (RN109) sobre Respuestas Quiz. Contiene los parámetros normalizados que se envían a la API externa de música.

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Seed_gen | Array | 1 a 3 elem. Max 30 car. | Catálogo de la API | Géneros musicales derivados de las respuestas de textura y época (RN109). |
| Targ_nrg | float | Decimal (2) | 0.00 a 1.00 | Nivel de intensidad y actividad sonora calculado a partir de preguntas 1 y 3. |
| Targ_val | float | Decimal (2) | 0.00 a 1.00 | Nivel de positividad emocional (melancolía cercana a 0.1, fiesta a 0.9) |
| Era_range | object/string | YYYY-YYYY | 1960-2029 | Rango de años de lanzamiento filtrado según la época elegida en la pregunta 2. |
| Exc_tags | Array | 1 a 2 elem. | Nombre genero | Etiquetas de exclusión derivadas de pregunta 5 para filtrar no deseados. |
| Novel_fact | float | Decimal (2) | 0.00 a 1.00 | Índice de exploración (popularidad inversa) ajustado según la pregunta 4 para evitar burbujas repetitivas. |

#### Canción:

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

#### Playlist:

Representa la colección de canciones afines generada al expandir una recomendación (RF-03) o al consolidar el historial de recomendaciones almacenado en el navegador (RF-05).

| Nombre del elemento | Tipo de dato | Formato y longitud | Rango | Descripción y reglas |
| --- | --- | --- | --- | --- |
| Playlist_id | String | UUID v4 (36 chars max) | Cadena alfanumérica unica | Identificador temporal de la lista generada en la sesión actual. |
| Tip_playlist | String | Enum/Texto | Expandida o histórica | Indica si proviene de expandir la canción semilla (RF-03) o de las recomendaciones acumuladas (RF-05). |
| Strack_id | String | 22 a 36 chars | Track_id si es válida o NULL si es historica | Referencia a la canción principal utilizada como semilla (RN107). |
| canciones | Array | Min 5 elem (para expandir) | Lista de objetos tipo cancion | Colección de pistas afines. Debe contener al menos 5 temas para ser válida (RN104). |
| Tot_pis | Integer | Natural | >=5 (expandida)<br>>=1 (histórica) | Contador total de canciones contenidas en la lista (RN104). |
| Fec_crea | DateTime | ISO 8601 | Fecha y hora válida | Marca temporal en la que se generó o actualizó la lista durante la sesión. |

### Especificación de requerimientos

La presente sección detalla de manera formal e inequívoca los requerimientos funcionales, no funcionales y restricciones legales del sistema FindMus, estableciendo sus condiciones de operación, entradas, salidas, manejo de excepciones y trazabilidad con las reglas de negocio e historias de usuario definidas previamente. Esta especificación constituye el contrato técnico entre el Modelo de Análisis y el Modelo de Diseño.

#### Especificación detallada de requerimientos funcionales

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

#### Especificación de requerimientos no funcionales y restricciones

| ID | Atributo o Categoría | Criterio de aceptación medible | Mecanismo de Cumplimiento | Trazabilidad |
| --- | --- | --- | --- | --- |
| RNF-01 | Usabilidad y simplicidad | El flujo completo (responder las 5 preguntas y visualizar la canción recomendada) debe completarse en menos de 120 segundos (2 minutos). La interfaz debe adaptarse correctamente a resoluciones desde 360 px (móvil) hasta 1920 px (escritorio). | Diseño web responsivo (CSS Grid/Flexbox), cuestionario de 5 pasos sin registro obligatorio (RN101) y controles de acción directos. | CNF-01, HU-01, RN101. |
| RNF-02 | Rendimiento / Tiempo de Respuesta | El tiempo transcurrido desde que el usuario envía el quiz hasta que se despliega la recomendación en pantalla no debe exceder los 5.0 segundos en condiciones normales de red. | Presupuesto de latencia acotado: máximo 3.0 s de timeout en la petición hacia la API musical externa y ≤ 2.0 s para procesamiento interno y renderizado. | CNF-02, RN108. |
| RNF-03 | Mantenibilidad e Interoperabilidad | 100 % de los mensajes intercambiados entre cliente, servidor y API externa deben utilizar formato JSON sobre HTTP/HTTPS. El cambio de proveedor musical no debe requerir modificaciones en la capa de presentación. | Arquitectura cliente-servidor en capas con desacoplamiento mediante la interfaz ClienteAPIExterna y normalización de objetos Cancion. | CNF-03, RF-02, RF-03, RF-05. |
| RFX-01 | Cumplimiento Legal y Copyright | 100 % de las pistas mostradas deben desplegar explícitamente título, artista, álbum y plataforma de origen (Prov_orig), con enlace externo oficial. 0 archivos de audio protegidos alojados en el servidor propio. | Atribución visible en tarjetas y reproductor, y delegación estricta de la reproducción de audio al widget embebido (iframe) del proveedor externo (RN105). | CNF-04, RN105. |

### Modelo de comportamiento

Vamos a ver cómo funciona el sistema durante su ejecución: qué acciones realiza el usuario, cómo responde la aplicación y cómo interactúan sus componentes para generar una recomendación musical.

A diferencia del Modelo de Dominio, que describe los elementos y sus relaciones, aquí vamos a representar el comportamiento dinámico del sistema. El comportamiento de FindMus se organiza alrededor de un proceso principal: recopilar las preferencias musicales del usuario mediante un cuestionario breve, procesar sus respuestas para construir un perfil musical temporal y utilizarlo para obtener una recomendación.

#### Comportamiento general del sistema

El funcionamiento de FindMus se divide en las etapas siguientes:

#### 1. Inicio de la interacción

El usuario ingresa a la aplicación y encuentra la opción para comenzar el cuestionario musical. No es necesario crear una cuenta ni iniciar sesión para utilizar la funcionalidad principal del sistema.

#### 2. Aplicación del cuestionario

El sistema presenta un conjunto de entre 3 y 5 preguntas relacionadas con las preferencias musicales del usuario. Cada pregunta contiene diferentes opciones de respuesta que permiten identificar características de sus gustos.

#### 3. Validación de respuestas

Antes de continuar, el sistema verifica que todas las preguntas hayan sido respondidas. Si existe alguna respuesta pendiente, se solicita al usuario completarla para poder avanzar.

#### 4. Construcción del perfil musical

Una vez completado el cuestionario, las respuestas son procesadas mediante una tabla de conversión que permite transformarlas en parámetros musicales normalizados. Estos parámetros conforman un perfil musical temporal que orienta la búsqueda de canciones.

#### 5. Generación de recomendación

El motor de recomendación utiliza el perfil musical para consultar canciones candidatas mediante el proveedor externo de música. Posteriormente, selecciona una canción principal que representa la recomendación obtenida para esa ejecución del cuestionario.

#### 6. Generación de playlist

A partir de la canción principal, el sistema realiza una búsqueda de canciones relacionadas para construir una playlist. Esta debe contener al menos cinco canciones para considerarse válida.

#### 7. Presentación de resultados

Finalmente, la aplicación presenta la canción recomendada y la playlist correspondiente. El usuario puede consultar la información musical obtenida y continuar explorando las canciones sugeridas.

#### 8. Registro en el historial

La recomendación principal se registra para permitir su consulta posterior. El historial conserva los metadatos de las canciones recomendadas, sin almacenar las respuestas del cuestionario ni el perfil musical temporal.

#### Diagrama de actividades

El diagrama de actividades representa la secuencia de acciones que se ejecutan durante el proceso principal de FindMus. También permite identificar los puntos de decisión y las condiciones necesarias para continuar con la recomendación musical.

El flujo comienza cuando el usuario inicia el cuestionario y termina cuando se muestran los resultados. Durante el proceso se contemplan validaciones para evitar que el sistema genere recomendaciones con información incompleta.

#### Diagrama de secuencia

El diagrama de secuencia representa la comunicación entre el usuario, la interfaz de FindMus, el módulo encargado del cuestionario, el motor de recomendación y el proveedor externo de música.

La interacción comienza cuando el usuario solicita iniciar el cuestionario. La interfaz presenta las preguntas y recibe las respuestas seleccionadas. Posteriormente, estas son enviadas al módulo de procesamiento para construir el perfil musical temporal.

Una vez generado el perfil, el motor de recomendación realiza las consultas necesarias al proveedor externo para obtener canciones candidatas. Después de seleccionar la canción principal, solicita canciones relacionadas para construir la playlist y devuelve los resultados a la interfaz.

Finalmente, la recomendación principal se registra en el historial y los resultados se presentan al usuario.

#### Escenarios de comportamiento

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

#### Consideraciones del comportamiento

El comportamiento del sistema debe respetar las reglas de negocio establecidas durante el análisis de requerimientos:

- El cuestionario puede utilizarse sin autenticación (RN101).
- Se requiere responder todas las preguntas antes de generar una recomendación (RN102).
- Cada ejecución del cuestionario produce una sola canción principal (RN103).
- La playlist debe contener un mínimo de cinco canciones (RN104).
- Las respuestas y el perfil musical son temporales y no deben persistirse más allá de la sesión del navegador (RN106).
- La canción principal funciona como punto de partida para generar la playlist relacionada (RN107).
- Los metadatos de las canciones deben conservar la atribución correspondiente (RFX-01).

En conclusión, el Modelo de Comportamiento permite comprender cómo se desarrolla el proceso de recomendación musical de FindMus, identificando las interacciones entre sus componentes, las decisiones que determinan el flujo de ejecución y las situaciones alternativas que pueden presentarse. Esta representación sirve como base para el desarrollo posterior de los algoritmos y los modelos de interacción del sistema.

### Algoritmos

A base de el establecimiento de reglas de negocio y requerimientos que condicionan el algoritmo central: RN102, RN103, RN104, RN107, RN109 y RF-05. Con base en ellas, se propone documentar el algoritmo con los tres artefactos complementarios como lo son, diagrama de flujo para la lógica de decisión, pseudocódigo para la precisión del calculo y un diagrama de actividades UML para el flujo de actividades entre capas.

#### Diagrama de Flujo

Distingue el flujo principal que va desde la carga del quiz hasta la generación de la playlist y el registro en el historial local.

![Diagrama de flujo del algoritmo de recomendación FindMus](ModAnalisis/images/image10.png)

#### Pseudocódigo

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

#### Diagrama de Actividades UML

Este diagrama muestra el reparto de responsabilidades entre el actor Usuario, la capa de presentación/ cliente web y el backend, con los servicios externos como participantes.

![Diagrama de actividades UML de FindMus](ModAnalisis/images/image11.png)

### Flujo de navegación usando IU

Para definir la experiencia del usuario, el diseño de la interfaz de FindMus se modela a través de un diagrama de flujo de navegación UI Flow Diagram o Storyboard. Este artefacto permite visualizar la ruta que sigue el oyente desde su llegada a la aplicación hasta la obtención de su recomendación musical, así como los posibles desvíos o flujos alternativos.

Metodológicamente, esta navegación se aborda aplicando el concepto de Máquinas de Estados. En este modelo, cada pantalla o vista de la interfaz representa un estado (por ejemplo: Inicio, Cuestionario, Cargando, Recomendación), mientras que las acciones del usuario representan las transiciones que permiten el paso de un estado a otro.

![Flujo de navegación usando interfaz de usuario (IU)](ModAnalisis/images/image12.png)

---

## MODELO DE DISEÑO

### Definición del estilo arquitectónico

#### Estilo arquitectónico seleccionado

Para el desarrollo de FindMus se propone utilizar una arquitectura cliente-servidor organizada en capas (Layered Architecture), complementada con el patrón Modelo-Vista-Controlador (MVC) para estructurar las responsabilidades internas del sistema.

Este estilo permite separar la interfaz de usuario, la lógica de negocio y el acceso a los datos y servicios externos, facilitando el mantenimiento, la escalabilidad y la modificación independiente de los componentes.

La arquitectura se divide en cuatro capas principales:

1. Capa de presentación (Frontend)

Es la encargada de proporcionar la interfaz gráfica con la que interactúa el usuario. Se desarrollará utilizando React, JavaScript, HTML y CSS. Sus principales responsabilidades son:

- Mostrar el cuestionario de preferencias musicales.
- Capturar y validar las respuestas del usuario.
- Presentar la canción recomendada y sus datos.
- Mostrar la playlist cuando el usuario solicite expandir su experiencia.
- Permitir reiniciar el cuestionario y consultar las recomendaciones anteriores.

2. Capa de lógica de negocio (Backend)

Se implementará mediante Node.js y Express. Es responsable de procesar las solicitudes provenientes del frontend y ejecutar las reglas que determinan el funcionamiento de FindMus.

Sus responsabilidades incluyen:

- Validar que todas las preguntas del cuestionario hayan sido respondidas.
- Transformar las respuestas en etiquetas musicales.
- Generar un perfil musical a partir de las preferencias detectadas.
- Ejecutar el algoritmo de recomendación.
- Seleccionar una única canción principal.
- Determinar si existen suficientes canciones para generar una playlist.
- Gestionar los errores de comunicación con servicios externos.

3. Almacenamiento local del historial

El historial de recomendaciones se conservará en el navegador del usuario mediante localStorage.

Esto permitirá consultar el historial de recomendaciones y recuperar las canciones sugeridas anteriormente.

De acuerdo con la regla RN106, las respuestas originales del cuestionario no deberán almacenarse de manera persistente. El historial conservará únicamente los metadatos de las recomendaciones generadas.

4. Capa de servicios externos

Está integrada por la API del proveedor musical seleccionado, como Spotify Web API o Last.fm.

Su función consiste en proporcionar información musical que el sistema no almacena directamente, por ejemplo:

- Títulos de canciones.
- Nombres de artistas.
- Portadas de álbumes.
- Información de pistas.
- Canciones relacionadas y playlists.
- Enlaces o recursos de reproducción disponibles.

La comunicación con este servicio será realizada exclusivamente desde el backend para proteger las credenciales privadas y centralizar el tratamiento de errores.

#### Justificación del estilo arquitectónico

La arquitectura cliente-servidor por capas se considera adecuada para FindMus debido a que el proyecto requiere procesar información proveniente del usuario, aplicar reglas de recomendación y consultar servicios externos.

La separación de responsabilidades ofrece las siguientes ventajas:

- Mantenibilidad: permite modificar el algoritmo de recomendación sin alterar la interfaz.
- Escalabilidad: facilita incorporar nuevas funcionalidades, como nuevos cuestionarios o proveedores musicales.
- Seguridad: evita exponer credenciales privadas de las API en el navegador.
- Reutilización: los componentes de recomendación pueden utilizarse desde diferentes funcionalidades.
- Flexibilidad: permite sustituir Spotify por Last.fm u otro proveedor sin reconstruir todo el sistema.
- Pruebas: facilita evaluar cada capa de manera independiente.

### Modelo de objetos

#### Descripción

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

### Modelo de Robustez

#### Descripción

El modelo de robustez permite identificar cómo interactúan los usuarios con el sistema y cómo se comunican los elementos internos para cumplir con los requerimientos funcionales.

Este modelo establece una conexión entre los casos de uso y el diseño detallado del sistema. Para ello, utiliza tres tipos de elementos:

- Objetos de frontera (Boundary): representan los elementos mediante los cuales el usuario o los sistemas externos interactúan con FindMus. Incluyen pantallas, formularios e interfaces de comunicación.
- Objetos de control (Control): contienen la lógica que coordina las operaciones y ejecuta las reglas del negocio.
- Objetos de entidad (Entity): representan la información que utiliza y administra el sistema.

### Modelo de interacción/dinámico

#### Descripción

El modelo de interacción o dinámico representa el comportamiento de FindMus durante su ejecución, mostrando cómo se comunican los actores, objetos y componentes a través del tiempo para realizar las diferentes funcionalidades del sistema.

A diferencia del modelo de objetos, que describe la estructura estática, el modelo dinámico permite observar la secuencia de acciones, los mensajes intercambiados y los cambios de estado que experimenta el sistema.

Para FindMus se consideran los siguientes elementos:

- Usuario visitante.
- Interfaz web desarrollada en React.
- API REST desarrollada con Node.js y Express.
- Controladores del sistema.
- Motor de recomendación.
- Servicio musical externo.

### Clases de software

#### Descripción

El diagrama de clases UML describe la estructura estática del software de FindMus: sus clases, atributos, operaciones y relaciones. Se deriva del modelo CRC y su diagrama de colaboración (Figura 3), del diccionario de datos y del estilo arquitectónico en capas con MVC (sección 10), y los refina hasta un nivel implementable en JavaScript (React en el cliente; Node.js y Express en el servidor).

Los nombres de las clases respetan el modelo CRC: Quiz, Pregunta, Respuesta, PerfilMusical, EtiquetaSemilla, MotorRecomendacion, Cancion, Playlist, Historial, ClienteAPIExterna, RepositorioHistorial y GestorErrores. Estos mismos nombres se usan en el modelo de objetos de la sección 11 (Quiz, Historial y ClienteAPIExterna). A las doce clases del CRC se añaden las clases de diseño necesarias para implementarlas: controladores REST, adaptadores por proveedor, la enumeración TipoPlaylist, RegistroHistorial y las clases de la interfaz web.

Notación: − privado, + público; estereotipos «controller», «domain service», «support service», «adapter», «repository», «interface», «value object» y «enumeration»; rombo negro = composición, rombo blanco = agregación, flecha discontinua abierta = dependencia, flecha discontinua con triángulo hueco = realización. Los colores siguen la leyenda del CRC (azul entidad, verde value object, naranja servicio de dominio, morado infraestructura).

#### Clases de dominio

Quiz, respuestas y perfil musical

Quiz compone de 3 a 5 Preguntas (RF-01) y valida que todas estén respondidas antes de continuar (RN102). Cada Respuesta se traduce a una EtiquetaSemilla, un value object inmutable, según la tabla única de RN109, y con esas etiquetas Quiz construye el PerfilMusical que recibirá el motor. Quiz puede reiniciarse (RF-04). Ni las respuestas ni el perfil se persisten (RN106).

![Figura 14.1. Clases de dominio: quiz y perfil musical](ModDiseño/images/image13.png)

**Figura 14.1. Clases de dominio: quiz y perfil musical.**

Canción, playlist e historial

Cancion guarda los metadatos del proveedor, incluido su origen (RFX-01). Playlist agrega al menos 5 canciones afines (RN104) y puede ser derivada de una canción principal (RN107) o histórica (RF-05). Historial registra cada recomendación mediante RegistroHistorial, que conserva solo metadatos de la canción y nunca el quiz (RN106).

![Figura 14.2. Clases de dominio: canción, playlist e historial](ModDiseño/images/image14.png)

**Figura 14.2. Clases de dominio: canción, playlist e historial.**

#### Servicios e infraestructura

MotorRecomendacion es un servicio de dominio independiente del proveedor musical (RNF-03): obtiene candidatas mediante la interfaz ClienteAPIExterna, calcula afinidad y novedad (RN103) y genera la playlist cuando hay al menos 5 canciones, usando la principal como semilla (RN104, RN107). ClienteSpotify y ClienteLastFm implementan la interfaz, guardan las credenciales solo en el servidor y aplican un tiempo de espera de 3 s. Los fallos se notifican a GestorErrores (RN108), que también informa preguntas faltantes (RN102) y playlists con menos de 5 canciones (RN104). RepositorioHistorial persiste el historial en el navegador mediante localStorage.

![Figura 14.3. Servicios de dominio e infraestructura](ModDiseño/images/image15.png)

**Figura 14.3. Servicios de dominio e infraestructura.**

#### Clases de control

Cada controlador atiende los endpoints de la API REST (sección 15.5), valida la petición y delega en las clases de dominio y servicio. No contienen reglas de negocio.

![Figura 14.4. Controladores y sus dependencias](ModDiseño/images/image16.png)

**Figura 14.4. Controladores y sus dependencias.**

#### Clases de la capa de presentación

La interfaz web se organiza en componentes de React. App enruta entre vistas; QuizPage atiende HU-01, ResultadoPage HU-02 y HU-05, PlaylistPage HU-03 y ReproductorEmbed HU-04. Toda comunicación con el backend se concentra en ApiClient.

![Figura 14.5. Clases de la capa de presentación (React)](ModDiseño/images/image17.png)

**Figura 14.5. Clases de la capa de presentación (React).**

#### Catálogo de clases y trazabilidad

| Clase | Capa | Responsabilidad | Trazabilidad (CF / RF / RN) |
| --- | --- | --- | --- |
| Quiz | Dominio (CRC) | Conoce las preguntas, valida completitud, construye el perfil y permite reiniciar. | CF-01; RF-01, RF-04; RN102 |
| Pregunta | Dominio (CRC) | Enunciado, opciones y categoría; estado de respuesta. | CF-01; RF-01 |
| Respuesta | Dominio (CRC) | Opción elegida; se traduce a EtiquetaSemilla. | CF-01; RF-01; RN109 |
| EtiquetaSemilla | Dominio (CRC) | Value object inmutable (género, energía, época, mood). | CF-01, CF-02; RN109 |
| PerfilMusical | Dominio (CRC) | Agrupa etiquetas y parámetros de la semilla; no se persiste. | CF-01, CF-02; RF-01, RF-02; RN106, RN109 |
| MotorRecomendacion | Servicio de dominio (CRC) | Calcula la canción principal y genera la playlist derivada. | CF-02, CF-03; RF-02, RF-03; RN103, RN104, RN107, RN108 |
| Cancion | Dominio (CRC) | Metadatos de una pista y proveedor de origen. | CF-02, CF-03; RF-02, RF-03; RN103, RN105, RN107 |
| Playlist | Dominio (CRC) | Colección de ≥ 5 canciones afines (derivada o histórica). | CF-03, CF-05; RF-03, RF-05; RN104, RN105, RN107 |
| Historial | Dominio (CRC) | Registra, recupera y genera la playlist histórica. | CF-05; RF-05; RN106 |
| ClienteAPIExterna | Infraestructura (CRC) | Interfaz de acceso al proveedor musical (JSON). | CF-02, CF-03; RF-02, RF-03; RN104, RN108; RNF-03 |
| RepositorioHistorial | Infraestructura (CRC) | Persistencia del historial en localStorage del navegador. | CF-05; RF-05; RN106 |
| GestorErrores | Soporte (CRC) | Mensajes de error, reintento y validaciones informativas. | CNF-06; RN102, RN104, RN108 |
| ClienteSpotify, ClienteLastFm | Infraestructura (diseño) | Implementan ClienteAPIExterna; credenciales y timeout de 3 s. | RNF-03; RN105, RN108 |
| RegistroHistorial, TipoPlaylist | Dominio (diseño) | Registro de metadatos persistido y enumeración DERIVADA / HISTORICA. | RF-05, RF-03; RN106 |
| CuestionarioController, RecomendacionController, PlaylistController, HistorialController | Control (diseño) | Reciben peticiones REST, validan entradas y coordinan clases de dominio. | RF-01 a RF-05; HU-01 a HU-05 |
| App, QuizPage, ResultadoPage, PlaylistPage, HistorialPage, ReproductorEmbed, ApiClient | Presentación (diseño) | Vistas React, reproductor embebido y cliente HTTP. | HU-01 a HU-05; RNF-01, RNF-02; RN105 |
| Usuario | Actor | Visitante sin autenticación (RN101). | RN101 |

#### Supuestos de diseño

- Historial anónimo. Al no haber autenticación (RN101), el historial se guarda únicamente en el navegador del visitante, sin identificador ni datos personales.
- Persistencia mínima. El historial solo almacena metadatos de canciones. El perfil musical y las respuestas no se guardan (RN106), por lo que el modelo no incluye persistencia de perfiles.
- Parámetros del motor. pesoAfinidad y pesoNovedad son configurables y se calibrarán con el grupo piloto.
- Tiempo de espera. El timeout de 3 s hacia el proveedor (RN108) forma parte del presupuesto de 5 s de RNF-02.

### Definición de componentes de software

#### Descripción

El diagrama de componentes UML muestra las unidades de software de FindMus, sus interfaces provistas y requeridas y su colaboración. Es la vista intermedia entre las clases (sección 14) y su instalación física (sección 16) y desarrolla el Nivel 2 del modelo C4 (contenedores) anunciado en el modelo de contexto. Los elementos externos coinciden con los del modelo de ambiente: el visitante con su navegador, y la API de Spotify/Last.fm.

#### Vista general del sistema

FindMus consta de dos componentes propios (interfaz web y API REST) y dos servicios externos (API del proveedor y widget embebido). La interfaz web nunca accede directamente a la API del proveedor: todo pasa por la API REST, que protege las credenciales (S-03).

![Figura 15.1. Diagrama de componentes: vista general](ModDiseño/images/image18.png)

**Figura 15.1. Diagrama de componentes: vista general.**

#### Componentes del backend

Los componentes del backend agrupan las clases de la sección 14 y se comunican solo mediante interfaces (IQuiz, IRecomendacion, IHistorial, IClienteAPIExterna, IRepositorio, IErrores). Así, el proveedor musical puede sustituirse sin afectar la lógica de negocio.

![Figura 15.2. Diagrama de componentes: descomposición del backend](ModDiseño/images/image19.png)

**Figura 15.2. Diagrama de componentes: descomposición del backend.**

#### Catálogo de componentes

| Componente | Tecnología | Responsabilidad / clases | Interfaces |
| --- | --- | --- | --- |
| Interfaz Web | React, HTML, CSS | Quiz, resultado, playlist e historial; incrusta el widget del proveedor. Clases: App, páginas, ReproductorEmbed, ApiClient. | Requiere: API REST, Embed |
| Rutas / API REST | Node.js, Express | Expone los endpoints y enruta cada petición al controlador. | Provee: API REST |
| Gestor de Errores | Express (middleware) | Clase GestorErrores: fallos de API, reintento y validaciones informativas (RN102, RN104, RN108). | Provee: IErrores |
| Controladores | Express | Cuestionario, Recomendación, Playlist e Historial. | Requiere: IQuiz, IRecomendacion, IHistorial |
| Módulo Quiz y Perfil | JavaScript | Quiz, Pregunta, Respuesta, EtiquetaSemilla y PerfilMusical (RN102, RN109). | Provee: IQuiz |
| Motor de Recomendación | JavaScript | MotorRecomendacion, Cancion y Playlist: recomendación y playlist derivada (RN103, RN104, RN107). | Provee: IRecomendacion<br>Requiere: IClienteAPIExterna |
| Módulo de Historial | JavaScript | Historial y RegistroHistorial; playlist histórica (RF-05). | Provee: IHistorial<br>Requiere: IRepositorio |
| Cliente API Externa | fetch/Axios, OAuth 2.0 | ClienteAPIExterna, ClienteSpotify, ClienteLastFm; normaliza JSON (RNF-03). | Provee: IClienteAPIExterna<br>Requiere: Web API del proveedor, IErrores |
| Repositorio Historial | localStorage (Web Storage API) | RepositorioHistorial y estructura JSON del historial. | Provee: IRepositorio<br>Requiere: navegador (Web Storage) |

#### Interfaz REST de la API

La API intercambia JSON sobre HTTPS. Se propone el siguiente conjunto de endpoints, que cubre los cinco requerimientos funcionales:

| Método | Ruta | Descripción | Trazabilidad |
| --- | --- | --- | --- |
| GET | /api/cuestionario | Devuelve las preguntas y opciones del quiz. | RF-01, HU-01 |
| POST | /api/recomendaciones | Recibe las respuestas, valida, genera el perfil y devuelve la canción principal; devuelve el resultado; el navegador lo registra en el historial local. | RF-02, RN102, RN103, HU-02, HU-05 |
| POST | /api/playlists/expandir | Recibe el trackId de la canción principal y devuelve la playlist derivada (≥ 5). | RF-03, RN104, RN107, HU-03 |
| POST | /api/playlists/historica | Construye una playlist con las recomendaciones previas. | RF-05 |

El reinicio del quiz (RF-04) se resuelve en el cliente, sin llamada a la API, ya que las respuestas no se persisten (RN106).

### Modelo de despliegue

#### Descripción

El diagrama de despliegue UML describe la arquitectura física de FindMus: los nodos y entornos de ejecución, los artefactos instalados en cada uno y las rutas de comunicación. Se alinea con los elementos del modelo de ambiente (navegador web, API Spotify/Last.fm y Equipo de Desarrollo con repositorio Git y CI/CD) y con los componentes de la sección 15.

El documento base no fija un proveedor de alojamiento, por lo que el modelo usa nodos genéricos. En el Sprint 3 pueden asignarse a servicios concretos (por ejemplo, Vercel o Netlify para el frontend y Render o Railway para la API) sin modificar el diseño.

#### Diagrama de despliegue

![Figura 16.1. Diagrama de despliegue de FindMus](ModDiseño/images/image20.png)

**Figura 16.1. Diagrama de despliegue de FindMus.**

#### Nodos y artefactos

| Nodo | Entorno de ejecución | Artefactos y descripción |
| --- | --- | --- |
| Dispositivo del usuario (PC o móvil) | Navegador web moderno (S-01) | findmus-frontend: SPA de React (index.html, bundle.js, estilos.css).<br>Spotify Embed: iframe del reproductor (RN105). localStorage: historial de recomendaciones. |
| Servidor web estático / CDN | Servidor de archivos estáticos | findmus-frontend/dist: build de producción de la interfaz web. |
| Servidor de aplicación | Node.js (LTS) | findmus-api: API REST con Express.<br>.env: credenciales del proveedor y puerto; no se versiona (S-03). |
| Repositorio de código (GitHub) | Plataforma Git y CI/CD | Código fuente y pipeline que construye y despliega el frontend y la API. |
| Servicios externos (nube) | Infraestructura del proveedor (S-02, S-04) | Spotify Web API / Last.fm API y servidor del widget Embed. |

#### Rutas de comunicación

| Origen | Destino | Protocolo | Descripción |
| --- | --- | --- | --- |
| Navegador | Servidor estático | HTTPS (443) | Descarga de la SPA y sus recursos. |
| Navegador (SPA) | Servidor de aplicación | HTTPS (443), REST/JSON | Envío del quiz; solicitud de playlist e historial. |
| Navegador (iframe) | Servidor del widget | HTTPS (443) | Reproducción embebida (RN105). |
| Servidor de aplicación | API del proveedor | HTTPS (443), REST/JSON, OAuth 2.0 | Búsqueda de canciones; timeout de 3 s (RN108). |
| Repositorio GitHub | Servidores estático y de aplicación | CI/CD (despliegue) | Publicación de nuevas versiones por el Equipo de Desarrollo. |

#### Ambientes de despliegue

- Desarrollo (local): frontend y API se ejecutan en la máquina de cada integrante con un archivo .env propio y credenciales de prueba.
- Producción / demostración: los tres nodos se publican de forma independiente desde el repositorio de GitHub.

#### Consideraciones de seguridad y calidad

- Las credenciales del proveedor residen solo en el servidor de aplicación y nunca llegan al navegador.
- Toda la comunicación usa HTTPS y la API restringe CORS al origen del frontend.
- El timeout de 3 s al proveedor permite cumplir el límite de 5 s de RNF-02 y ofrecer reintento (RN108).
- Cada canción se muestra con artista, álbum y proveedor de origen (RFX-01).

---

> [🏠 Inicio (README)](README.md) · [⬇️ Descargar narrativaEq4_Los_ADS.docx](narrativaEq4_Los_ADS.docx?raw=1) · [Requerimientos](Requerimientos/README.md) · [ModAnalisis](ModAnalisis/README.md) · [ModDiseño](ModDiseño/README.md)
