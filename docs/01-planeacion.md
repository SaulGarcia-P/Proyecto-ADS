> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [2. Requerimientos ➡️](../Requerimientos/README.md)

# 1. Planeación

_Introducción, propuesta, objetivos, metodología, arquitectura y cronograma_

## Contenido del módulo

- [Introducción:](secciones/01-planeacion/introduccion.md)
- [Propuesta:](secciones/01-planeacion/propuesta.md)
- [Objetivo General:](secciones/01-planeacion/objetivo-general.md)
- [Objetivos específicos:](secciones/01-planeacion/objetivos-especificos.md)
- [Metodología](secciones/01-planeacion/metodologia.md)
- [Arquitectura del proyecto](secciones/01-planeacion/arquitectura-del-proyecto.md)
- [Diagrama de contexto](secciones/01-planeacion/diagrama-de-contexto.md)
- [Cronograma](secciones/01-planeacion/cronograma.md)

---

## Introducción:

La música, más allá de su dimensión estética, constituye una de las formas más inmediatas de exploración sensorial y de construcción de identidad personal. En la era de la sobreabundancia de catálogos digitales, paradójicamente, el oyente enfrenta una dificultad creciente: encontrar aquello que aún no sabe que le gusta. Los algoritmos tradicionales, optimizados para la retención y no para la curiosidad, tienden a reforzar gustos preexistentes y a encapsular al usuario en burbujas de recomendación cada vez más estrechas. Es en esta tensión donde nace FindMus, una propuesta que apuesta por lo contrario: un sistema que, a partir de una interacción mínima y deliberadamente breve, amplíe el horizonte musical del usuario en lugar de clonarlo.

El presente documento constituye el expediente de análisis y diseño del sistema FindMus, elaborado en el marco de la asignatura de Análisis y Diseño de Sistemas de la carrera de Ingeniería en Inteligencia Artificial de la ESCOM-IPN. Lejos de ser una recopilación descriptiva de decisiones técnicas, este trabajo documenta el razonamiento que sostiene cada elección: desde la formulación del problema y la definición del alcance, hasta la especificación de requerimientos, el modelado del comportamiento del sistema y la definición de su arquitectura. El hilo conductor es una pregunta de ingeniería: ¿cómo traducir una intención de descubrimiento musical en un flujo de software simple, rápido y confiable?

Para responderla, el documento se organiza en tres grandes bloques que reflejan el ciclo de vida clásico del desarrollo de software. El primero, Planeación, establece la propuesta de valor, los objetivos, la metodología Scrum con sus sprints, la arquitectura preliminar, el diagrama de contexto y el cronograma. El segundo, Requerimientos, formaliza la visión del producto, los requerimientos funcionales y no funcionales, los actores, las reglas del negocio, el Product Backlog con historias de usuario y criterios de aceptación, y el tablero de trabajo por sprints. El tercero, Modelos de Análisis y Diseño, profundiza en el modelo de ambiente y contexto, las características de alto nivel, el modelo CRC, el diccionario de datos, la especificación de requerimientos, los modelos de comportamiento, los algoritmos, el flujo de navegación, el estilo arquitectónico, el modelo de objetos, el modelo de robustez, el modelo de interacción, las clases y componentes de software, y el modelo de despliegue.

En conjunto, este documento no solo describe qué se desea construir, sino que justifica cómo se analiza, se decide y se valida una solución de software. FindMus se concibe así como un ejercicio académico riguroso y, al mismo tiempo, como una propuesta con sentido: devolver al oyente la posibilidad de sorprenderse con la música que aún no conoce.

## Propuesta:

Una aplicación web que pueda conocer al usuario mediante un quiz para familiarizarse con sus gustos musicales. Una vez se familiariza con el gusto musical del usuario, la app arroja una recomendación, una canción, que puede quedarse solo ahí, o expandir la experiencia, arrojando una playlist similar a los gustos del usuario.

## Objetivo General:

Desarrollar una aplicación web que recomiende música que pueda expandir los gustos y conocimiento musical de los usuarios con el objetivo de maximizar o expandir la experiencia sensorial.

## Objetivos específicos:

- Analizar y clasificar los perfiles musicales mediante un cuestionario interactivo (quiz) breve que recopile los géneros, ritmos y preferencias clave del usuario.
- Diseñar e implementar el motor de recomendación simplificado (utilizando reglas de asociación o la integración con una API externa como Spotify Web API o Last.fm) para identificar canciones y listas afines al perfil detectado.
- Desarrollar una interfaz de usuario web intuitiva y responsiva que guíe al usuario de forma fluida desde el quiz hasta la recomendación individual y la opción de expandir la playlist.
- Validar la precisión de las recomendaciones y la experiencia de usuario mediante pruebas funcionales con un grupo piloto para asegurar que el contenido sugerido realmente amplíe su espectro musical.

## Metodología

Metodología Scrum Ágil.

Se harán sprints cortos, entre 1 y 2 semanas (posiblemente una para agilizar tiempos):

- Sprint 1 (Análisis y Prototipado): Definición del Backlog, diagramas de contexto/dominio y diseño de las maquetas de la interfaz (UI).
- Sprint 2 (Desarrollo del Core): Implementación del quiz e integración con la API externa (Spotify/Last.fm).
- Sprint 3 (Expansión y Cierre): Reproducción/Embed de la playlist, pruebas de aceptación y ajuste final de la documentación.

## Arquitectura del proyecto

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

## Diagrama de contexto

![Diagrama de contexto de FindMus](images/image3.png)

## Cronograma

![Cronograma de actividades FindMus](images/image4.png)

---

> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [2. Requerimientos ➡️](../Requerimientos/README.md)
