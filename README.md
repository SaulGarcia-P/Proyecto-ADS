<p align="center">
  <img src=".github/assets/image1.png" alt="Escudo Instituto Politécnico Nacional (IPN)" height="95" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src=".github/assets/image2.png" alt="Escudo Escuela Superior de Cómputo (ESCOM)" height="95" />
</p>

# FindMus — Sistema de Descubrimiento Musical

**INSTITUTO POLITÉCNICO NACIONAL · ESCOM**  
Análisis y Diseño de Sistemas · Grupo **4BV1** · Ingeniería en Inteligencia Artificial

Aplicación web de descubrimiento musical basada en un cuestionario breve (3 a 5 preguntas), motor de afinidad/novedad, reproductor embebido e historial local en el navegador.

**Equipo:** Chapina de la Rosa José Antonio · García Peñalva Saúl · López Aguilar Minerva · Pena Galvez Iokebed

---

## Estructura del Proyecto (`proy FindMus`)

```text
proy FindMus/
├── narrativaEq4_Los_ADS.docx  # Narrativa completa del proyecto (Word)
├── Requerimientos/            # Módulo 2: Requerimientos, actores, reglas y Product Backlog
├── ModAnalisis/               # Módulo 3: Ambiente, contexto, CRC, Dominio, comportamiento, algoritmos e IU
├── ModDiseño/                 # Módulo 4: Estilo arquitectónico, objetos, robustez, clases, componentes y despliegue
├── Implementación/            # Código fuente React + Vite, Backend Express + MongoDB y pruebas
└── VideoEntrega/              # Carpeta reservada para el video de entrega final
```

### Accesos directos por carpeta

| Entregable | Contenido | Acceso |
| --- | --- | --- |
| **Narrativa completa** | Documento completo legible en GitHub + archivo `.docx` | [📖 Leer documento completo](NARRATIVA_COMPLETA.md) · [⬇️ narrativaEq4_Los_ADS.docx](narrativaEq4_Los_ADS.docx?raw=1) |
| **Requerimientos** | Visión, RF/RNF, stakeholders, actores, reglas y Backlog | [Requerimientos/](Requerimientos/README.md) |
| **Modelo de Análisis** | Ambiente, contexto, CRC, Dominio, Diccionario, comportamiento y algoritmos | [ModAnalisis/](ModAnalisis/README.md) |
| **Modelo de Diseño** | Estilo arquitectónico, objetos, robustez, clases, componentes y despliegue | [ModDiseño/](ModDiseño/README.md) |
| **Implementación** | Frontend React, Backend Node/Express, pruebas unitarias y build | [Implementación/](Implementación/README.md) |
| **Video de Entrega** | Espacio reservado para video demostrativo del sistema | [VideoEntrega/](VideoEntrega/README.md) |

---

## Narrativa completa

Consulta todo el documento del proyecto directamente en GitHub en **[📖 NARRATIVA_COMPLETA.md](NARRATIVA_COMPLETA.md)** o descarga el archivo original en **[⬇️ narrativaEq4_Los_ADS.docx](narrativaEq4_Los_ADS.docx?raw=1)**.

### Documentación interactiva por contenido

Despliega el módulo que te interese para abrir **únicamente la sección seleccionada**:

<details>
<summary><strong>1. Planeación</strong> — Introducción, propuesta, objetivos, metodología, arquitectura y cronograma</summary>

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

</details>

<details>
<summary><strong>2. Requerimientos</strong> — Historial de revisiones, visión, RF/RNF, stakeholders, actores, reglas de negocio y Product Backlog</summary>

> 📂 **[Abrir todo el módulo 2. Requerimientos](Requerimientos/README.md)**

- [Historial de revisiones:](Requerimientos/secciones/historial-de-revisiones.md)
- [Visión del producto:](Requerimientos/secciones/vision-del-producto.md)
- [Requerimientos de software:](Requerimientos/secciones/requerimientos-de-software.md)
  - [Requerimientos Funcionales (RF)](Requerimientos/secciones/requerimientos-de-software.md#requerimientos-funcionales-rf)
  - [Requerimientos No Funcionales (RNF)](Requerimientos/secciones/requerimientos-de-software.md#requerimientos-no-funcionales-rnf)
- [Definición de Stakeholders:](Requerimientos/secciones/definicion-de-stakeholders.md)
- [Definición de actores:](Requerimientos/secciones/definicion-de-actores.md)
- [Reglas del negocio:](Requerimientos/secciones/reglas-del-negocio.md)
- [Gestión del proyecto:](Requerimientos/secciones/gestion-del-proyecto.md)
  - [Tablero de requerimientos.](Requerimientos/secciones/gestion-del-proyecto.md#tablero-de-requerimientos)

</details>

<details>
<summary><strong>3. Modelo de Análisis</strong> — Ambiente, contexto, características, CRC, Dominio, Diccionario de datos, especificación, comportamiento, algoritmos e IU</summary>

> 📂 **[Abrir todo el módulo 3. Modelo de Análisis](ModAnalisis/README.md)**

- [Modelo de ambiente](ModAnalisis/secciones/modelo-de-ambiente.md)
  - [Elementos del ambiente](ModAnalisis/secciones/modelo-de-ambiente.md#elementos-del-ambiente)
  - [Interfaces](ModAnalisis/secciones/modelo-de-ambiente.md#interfaces)
  - [Restricciones ambientales](ModAnalisis/secciones/modelo-de-ambiente.md#restricciones-ambientales)
  - [Supuestos y dependencias externas](ModAnalisis/secciones/modelo-de-ambiente.md#supuestos-y-dependencias-externas)
  - [Trazabilidad](ModAnalisis/secciones/modelo-de-ambiente.md#trazabilidad)
- [Modelo de contexto](ModAnalisis/secciones/modelo-de-contexto.md)
  - [Descripción de actores y sistemas externos](ModAnalisis/secciones/modelo-de-contexto.md#descripción-de-actores-y-sistemas-externos)
  - [Flujos principales](ModAnalisis/secciones/modelo-de-contexto.md#flujos-principales)
- [Características de alto nivel del sistema](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md)
  - [Características funcionales de alto nivel](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md#características-funcionales-de-alto-nivel)
  - [Características no funcionales de alto nivel](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md#características-no-funcionales-de-alto-nivel)
  - [Trazabilidad con requerimientos](ModAnalisis/secciones/caracteristicas-de-alto-nivel-del-sistema.md#trazabilidad-con-requerimientos)
- [Modelo CRC](ModAnalisis/secciones/modelo-crc.md)
  - [Identificación de clases candidatas](ModAnalisis/secciones/modelo-crc.md#identificación-de-clases-candidatas)
  - [Tarjetas CRC](ModAnalisis/secciones/modelo-crc.md#tarjetas-crc)
  - [Relación entre clases](ModAnalisis/secciones/modelo-crc.md#relación-entre-clases)
  - [Trazabilidad con características y requerimientos](ModAnalisis/secciones/modelo-crc.md#trazabilidad-con-características-y-requerimientos)
- [Modelo de Dominio](ModAnalisis/secciones/modelo-de-dominio.md)
- [Diccionario de datos](ModAnalisis/secciones/diccionario-de-datos.md)
  - [Respuestas Quiz:](ModAnalisis/secciones/diccionario-de-datos.md#respuestas-quiz)
  - [Perfil Semilla:](ModAnalisis/secciones/diccionario-de-datos.md#perfil-semilla)
  - [Canción:](ModAnalisis/secciones/diccionario-de-datos.md#canción)
  - [Playlist:](ModAnalisis/secciones/diccionario-de-datos.md#playlist)
- [Especificación de requerimientos](ModAnalisis/secciones/especificacion-de-requerimientos.md)
  - [Especificación detallada de requerimientos funcionales](ModAnalisis/secciones/especificacion-de-requerimientos.md#especificación-detallada-de-requerimientos-funcionales)
  - [Especificación de requerimientos no funcionales y restricciones](ModAnalisis/secciones/especificacion-de-requerimientos.md#especificación-de-requerimientos-no-funcionales-y-restricciones)
- [Modelo de comportamiento](ModAnalisis/secciones/modelo-de-comportamiento.md)
- [Algoritmos](ModAnalisis/secciones/algoritmos.md)
- [Flujo de navegación usando IU](ModAnalisis/secciones/flujo-de-navegacion-usando-iu.md)

</details>

<details>
<summary><strong>4. Modelo de Diseño</strong> — Estilo arquitectónico, objetos, robustez, interacción, clases, componentes y despliegue</summary>

> 📂 **[Abrir todo el módulo 4. Modelo de Diseño](ModDiseño/README.md)**

- [Definición del estilo arquitectónico](ModDiseño/secciones/definicion-del-estilo-arquitectonico.md)
  - [Estilo arquitectónico seleccionado](ModDiseño/secciones/definicion-del-estilo-arquitectonico.md#estilo-arquitectónico-seleccionado)
  - [Justificación del estilo arquitectónico](ModDiseño/secciones/definicion-del-estilo-arquitectonico.md#justificación-del-estilo-arquitectónico)
- [Modelo de objetos](ModDiseño/secciones/modelo-de-objetos.md)
  - [Descripción](ModDiseño/secciones/modelo-de-objetos.md#descripción)
- [Modelo de Robustez](ModDiseño/secciones/modelo-de-robustez.md)
  - [Descripción](ModDiseño/secciones/modelo-de-robustez.md#descripción)
- [Modelo de interacción/dinámico](ModDiseño/secciones/modelo-de-interaccion-dinamico.md)
  - [Descripción](ModDiseño/secciones/modelo-de-interaccion-dinamico.md#descripción)
- [Clases de software](ModDiseño/secciones/clases-de-software.md)
  - [Descripción](ModDiseño/secciones/clases-de-software.md#descripción)
  - [Clases de dominio](ModDiseño/secciones/clases-de-software.md#clases-de-dominio)
  - [Servicios e infraestructura](ModDiseño/secciones/clases-de-software.md#servicios-e-infraestructura)
  - [Clases de control](ModDiseño/secciones/clases-de-software.md#clases-de-control)
  - [Clases de la capa de presentación](ModDiseño/secciones/clases-de-software.md#clases-de-la-capa-de-presentación)
  - [Catálogo de clases y trazabilidad](ModDiseño/secciones/clases-de-software.md#catálogo-de-clases-y-trazabilidad)
  - [Supuestos de diseño](ModDiseño/secciones/clases-de-software.md#supuestos-de-diseño)
- [Definición de componentes de software](ModDiseño/secciones/definicion-de-componentes-de-software.md)
  - [Descripción](ModDiseño/secciones/definicion-de-componentes-de-software.md#descripción)
  - [Vista general del sistema](ModDiseño/secciones/definicion-de-componentes-de-software.md#vista-general-del-sistema)
  - [Componentes del backend](ModDiseño/secciones/definicion-de-componentes-de-software.md#componentes-del-backend)
  - [Catálogo de componentes](ModDiseño/secciones/definicion-de-componentes-de-software.md#catálogo-de-componentes)
  - [Interfaz REST de la API](ModDiseño/secciones/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api)
- [Modelo de despliegue](ModDiseño/secciones/modelo-de-despliegue.md)
  - [Descripción](ModDiseño/secciones/modelo-de-despliegue.md#descripción)
  - [Diagrama de despliegue](ModDiseño/secciones/modelo-de-despliegue.md#diagrama-de-despliegue)
  - [Nodos y artefactos](ModDiseño/secciones/modelo-de-despliegue.md#nodos-y-artefactos)
  - [Rutas de comunicación](ModDiseño/secciones/modelo-de-despliegue.md#rutas-de-comunicación)
  - [Ambientes de despliegue](ModDiseño/secciones/modelo-de-despliegue.md#ambientes-de-despliegue)
  - [Consideraciones de seguridad y calidad](ModDiseño/secciones/modelo-de-despliegue.md#consideraciones-de-seguridad-y-calidad)

</details>

---

## Ejecución rápida local (`Implementación/`)

| Componente | Comandos | Puerto / URL | Guía |
| --- | --- | --- | --- |
| **Frontend** (`React 19 + Vite`) | `cd Implementación && npm run dev` | `http://localhost:5173` | [ARQUITECTURA_FRONTEND.md](Implementación/ARQUITECTURA_FRONTEND.md) |
| **Backend** (`Node.js + Express + YouTube Data API`) | `cd Implementación/backend && npm run dev` | `http://localhost:3000/api` | [Interfaz REST de la API](ModDiseño/secciones/definicion-de-componentes-de-software.md#interfaz-rest-de-la-api) |
| **Pruebas y Build** | `cd Implementación && npm test && npm run build` | `Implementación/dist/` | [Implementación/README.md](Implementación/README.md) |
