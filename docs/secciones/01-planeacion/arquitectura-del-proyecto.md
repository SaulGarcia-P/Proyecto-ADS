> [🏠 Inicio (README)](../../../README.md) · [📂 1. Planeación](../../01-planeacion.md) · [📖 Documentación completa](../../DOCUMENTACION_COMPLETA.md) · [⬅️ Anterior](metodologia.md) · [Siguiente ➡️](diagrama-de-contexto.md)

# Arquitectura del proyecto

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

---

> [🏠 Inicio (README)](../../../README.md) · [📂 1. Planeación](../../01-planeacion.md) · [📖 Documentación completa](../../DOCUMENTACION_COMPLETA.md) · [⬅️ Anterior](metodologia.md) · [Siguiente ➡️](diagrama-de-contexto.md)
