> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [⬅️ 3. Modelo de Análisis](03-modelo-analisis.md)

# 4. Modelo de Diseño

_Estilo arquitectónico, objetos, robustez, interacción, clases, componentes y despliegue_

## Contenido del módulo

- [Definición del estilo arquitectónico](secciones/04-modelo-diseno/definicion-del-estilo-arquitectonico.md)
- [Modelo de objetos](secciones/04-modelo-diseno/modelo-de-objetos.md)
- [Modelo de Robustez](secciones/04-modelo-diseno/modelo-de-robustez.md)
- [Modelo de interacción/dinámico](secciones/04-modelo-diseno/modelo-de-interaccion-dinamico.md)
- [Clases de software](secciones/04-modelo-diseno/clases-de-software.md)
- [Definición de componentes de software](secciones/04-modelo-diseno/definicion-de-componentes-de-software.md)
- [Modelo de despliegue](secciones/04-modelo-diseno/modelo-de-despliegue.md)

---

## Definición del estilo arquitectónico

### Estilo arquitectónico seleccionado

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

### Justificación del estilo arquitectónico

La arquitectura cliente-servidor por capas se considera adecuada para FindMus debido a que el proyecto requiere procesar información proveniente del usuario, aplicar reglas de recomendación y consultar servicios externos.

La separación de responsabilidades ofrece las siguientes ventajas:

- Mantenibilidad: permite modificar el algoritmo de recomendación sin alterar la interfaz.
- Escalabilidad: facilita incorporar nuevas funcionalidades, como nuevos cuestionarios o proveedores musicales.
- Seguridad: evita exponer credenciales privadas de las API en el navegador.
- Reutilización: los componentes de recomendación pueden utilizarse desde diferentes funcionalidades.
- Flexibilidad: permite sustituir Spotify por Last.fm u otro proveedor sin reconstruir todo el sistema.
- Pruebas: facilita evaluar cada capa de manera independiente.

## Modelo de objetos

### Descripción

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

## Modelo de Robustez

### Descripción

El modelo de robustez permite identificar cómo interactúan los usuarios con el sistema y cómo se comunican los elementos internos para cumplir con los requerimientos funcionales.

Este modelo establece una conexión entre los casos de uso y el diseño detallado del sistema. Para ello, utiliza tres tipos de elementos:

- Objetos de frontera (Boundary): representan los elementos mediante los cuales el usuario o los sistemas externos interactúan con FindMus. Incluyen pantallas, formularios e interfaces de comunicación.
- Objetos de control (Control): contienen la lógica que coordina las operaciones y ejecuta las reglas del negocio.
- Objetos de entidad (Entity): representan la información que utiliza y administra el sistema.

## Modelo de interacción/dinámico

### Descripción

El modelo de interacción o dinámico representa el comportamiento de FindMus durante su ejecución, mostrando cómo se comunican los actores, objetos y componentes a través del tiempo para realizar las diferentes funcionalidades del sistema.

A diferencia del modelo de objetos, que describe la estructura estática, el modelo dinámico permite observar la secuencia de acciones, los mensajes intercambiados y los cambios de estado que experimenta el sistema.

Para FindMus se consideran los siguientes elementos:

- Usuario visitante.
- Interfaz web desarrollada en React.
- API REST desarrollada con Node.js y Express.
- Controladores del sistema.
- Motor de recomendación.
- Servicio musical externo.

## Clases de software

### Descripción

El diagrama de clases UML describe la estructura estática del software de FindMus: sus clases, atributos, operaciones y relaciones. Se deriva del modelo CRC y su diagrama de colaboración (Figura 3), del diccionario de datos y del estilo arquitectónico en capas con MVC (sección 10), y los refina hasta un nivel implementable en JavaScript (React en el cliente; Node.js y Express en el servidor).

Los nombres de las clases respetan el modelo CRC: Quiz, Pregunta, Respuesta, PerfilMusical, EtiquetaSemilla, MotorRecomendacion, Cancion, Playlist, Historial, ClienteAPIExterna, RepositorioHistorial y GestorErrores. Estos mismos nombres se usan en el modelo de objetos de la sección 11 (Quiz, Historial y ClienteAPIExterna). A las doce clases del CRC se añaden las clases de diseño necesarias para implementarlas: controladores REST, adaptadores por proveedor, la enumeración TipoPlaylist, RegistroHistorial y las clases de la interfaz web.

Notación: − privado, + público; estereotipos «controller», «domain service», «support service», «adapter», «repository», «interface», «value object» y «enumeration»; rombo negro = composición, rombo blanco = agregación, flecha discontinua abierta = dependencia, flecha discontinua con triángulo hueco = realización. Los colores siguen la leyenda del CRC (azul entidad, verde value object, naranja servicio de dominio, morado infraestructura).

### Clases de dominio

Quiz, respuestas y perfil musical

Quiz compone de 3 a 5 Preguntas (RF-01) y valida que todas estén respondidas antes de continuar (RN102). Cada Respuesta se traduce a una EtiquetaSemilla, un value object inmutable, según la tabla única de RN109, y con esas etiquetas Quiz construye el PerfilMusical que recibirá el motor. Quiz puede reiniciarse (RF-04). Ni las respuestas ni el perfil se persisten (RN106).

![Figura 14.1. Clases de dominio: quiz y perfil musical](images/image13.png)

**Figura 14.1. Clases de dominio: quiz y perfil musical.**

Canción, playlist e historial

Cancion guarda los metadatos del proveedor, incluido su origen (RFX-01). Playlist agrega al menos 5 canciones afines (RN104) y puede ser derivada de una canción principal (RN107) o histórica (RF-05). Historial registra cada recomendación mediante RegistroHistorial, que conserva solo metadatos de la canción y nunca el quiz (RN106).

![Figura 14.2. Clases de dominio: canción, playlist e historial](images/image14.png)

**Figura 14.2. Clases de dominio: canción, playlist e historial.**

### Servicios e infraestructura

MotorRecomendacion es un servicio de dominio independiente del proveedor musical (RNF-03): obtiene candidatas mediante la interfaz ClienteAPIExterna, calcula afinidad y novedad (RN103) y genera la playlist cuando hay al menos 5 canciones, usando la principal como semilla (RN104, RN107). ClienteSpotify y ClienteLastFm implementan la interfaz, guardan las credenciales solo en el servidor y aplican un tiempo de espera de 3 s. Los fallos se notifican a GestorErrores (RN108), que también informa preguntas faltantes (RN102) y playlists con menos de 5 canciones (RN104). RepositorioHistorial persiste el historial en el navegador mediante localStorage.

![Figura 14.3. Servicios de dominio e infraestructura](images/image15.png)

**Figura 14.3. Servicios de dominio e infraestructura.**

### Clases de control

Cada controlador atiende los endpoints de la API REST (sección 15.5), valida la petición y delega en las clases de dominio y servicio. No contienen reglas de negocio.

![Figura 14.4. Controladores y sus dependencias](images/image16.png)

**Figura 14.4. Controladores y sus dependencias.**

### Clases de la capa de presentación

La interfaz web se organiza en componentes de React. App enruta entre vistas; QuizPage atiende HU-01, ResultadoPage HU-02 y HU-05, PlaylistPage HU-03 y ReproductorEmbed HU-04. Toda comunicación con el backend se concentra en ApiClient.

![Figura 14.5. Clases de la capa de presentación (React)](images/image17.png)

**Figura 14.5. Clases de la capa de presentación (React).**

### Catálogo de clases y trazabilidad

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

### Supuestos de diseño

- Historial anónimo. Al no haber autenticación (RN101), el historial se guarda únicamente en el navegador del visitante, sin identificador ni datos personales.
- Persistencia mínima. El historial solo almacena metadatos de canciones. El perfil musical y las respuestas no se guardan (RN106), por lo que el modelo no incluye persistencia de perfiles.
- Parámetros del motor. pesoAfinidad y pesoNovedad son configurables y se calibrarán con el grupo piloto.
- Tiempo de espera. El timeout de 3 s hacia el proveedor (RN108) forma parte del presupuesto de 5 s de RNF-02.

## Definición de componentes de software

### Descripción

El diagrama de componentes UML muestra las unidades de software de FindMus, sus interfaces provistas y requeridas y su colaboración. Es la vista intermedia entre las clases (sección 14) y su instalación física (sección 16) y desarrolla el Nivel 2 del modelo C4 (contenedores) anunciado en el modelo de contexto. Los elementos externos coinciden con los del modelo de ambiente: el visitante con su navegador, y la API de Spotify/Last.fm.

### Vista general del sistema

FindMus consta de dos componentes propios (interfaz web y API REST) y dos servicios externos (API del proveedor y widget embebido). La interfaz web nunca accede directamente a la API del proveedor: todo pasa por la API REST, que protege las credenciales (S-03).

![Figura 15.1. Diagrama de componentes: vista general](images/image18.png)

**Figura 15.1. Diagrama de componentes: vista general.**

### Componentes del backend

Los componentes del backend agrupan las clases de la sección 14 y se comunican solo mediante interfaces (IQuiz, IRecomendacion, IHistorial, IClienteAPIExterna, IRepositorio, IErrores). Así, el proveedor musical puede sustituirse sin afectar la lógica de negocio.

![Figura 15.2. Diagrama de componentes: descomposición del backend](images/image19.png)

**Figura 15.2. Diagrama de componentes: descomposición del backend.**

### Catálogo de componentes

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

### Interfaz REST de la API

La API intercambia JSON sobre HTTPS. Se propone el siguiente conjunto de endpoints, que cubre los cinco requerimientos funcionales:

| Método | Ruta | Descripción | Trazabilidad |
| --- | --- | --- | --- |
| GET | /api/cuestionario | Devuelve las preguntas y opciones del quiz. | RF-01, HU-01 |
| POST | /api/recomendaciones | Recibe las respuestas, valida, genera el perfil y devuelve la canción principal; devuelve el resultado; el navegador lo registra en el historial local. | RF-02, RN102, RN103, HU-02, HU-05 |
| POST | /api/playlists/expandir | Recibe el trackId de la canción principal y devuelve la playlist derivada (≥ 5). | RF-03, RN104, RN107, HU-03 |
| POST | /api/playlists/historica | Construye una playlist con las recomendaciones previas. | RF-05 |

El reinicio del quiz (RF-04) se resuelve en el cliente, sin llamada a la API, ya que las respuestas no se persisten (RN106).

## Modelo de despliegue

### Descripción

El diagrama de despliegue UML describe la arquitectura física de FindMus: los nodos y entornos de ejecución, los artefactos instalados en cada uno y las rutas de comunicación. Se alinea con los elementos del modelo de ambiente (navegador web, API Spotify/Last.fm y Equipo de Desarrollo con repositorio Git y CI/CD) y con los componentes de la sección 15.

El documento base no fija un proveedor de alojamiento, por lo que el modelo usa nodos genéricos. En el Sprint 3 pueden asignarse a servicios concretos (por ejemplo, Vercel o Netlify para el frontend y Render o Railway para la API) sin modificar el diseño.

### Diagrama de despliegue

![Figura 16.1. Diagrama de despliegue de FindMus](images/image20.png)

**Figura 16.1. Diagrama de despliegue de FindMus.**

### Nodos y artefactos

| Nodo | Entorno de ejecución | Artefactos y descripción |
| --- | --- | --- |
| Dispositivo del usuario (PC o móvil) | Navegador web moderno (S-01) | findmus-frontend: SPA de React (index.html, bundle.js, estilos.css).<br>Spotify Embed: iframe del reproductor (RN105). localStorage: historial de recomendaciones. |
| Servidor web estático / CDN | Servidor de archivos estáticos | findmus-frontend/dist: build de producción de la interfaz web. |
| Servidor de aplicación | Node.js (LTS) | findmus-api: API REST con Express.<br>.env: credenciales del proveedor y puerto; no se versiona (S-03). |
| Repositorio de código (GitHub) | Plataforma Git y CI/CD | Código fuente y pipeline que construye y despliega el frontend y la API. |
| Servicios externos (nube) | Infraestructura del proveedor (S-02, S-04) | Spotify Web API / Last.fm API y servidor del widget Embed. |

### Rutas de comunicación

| Origen | Destino | Protocolo | Descripción |
| --- | --- | --- | --- |
| Navegador | Servidor estático | HTTPS (443) | Descarga de la SPA y sus recursos. |
| Navegador (SPA) | Servidor de aplicación | HTTPS (443), REST/JSON | Envío del quiz; solicitud de playlist e historial. |
| Navegador (iframe) | Servidor del widget | HTTPS (443) | Reproducción embebida (RN105). |
| Servidor de aplicación | API del proveedor | HTTPS (443), REST/JSON, OAuth 2.0 | Búsqueda de canciones; timeout de 3 s (RN108). |
| Repositorio GitHub | Servidores estático y de aplicación | CI/CD (despliegue) | Publicación de nuevas versiones por el Equipo de Desarrollo. |

### Ambientes de despliegue

- Desarrollo (local): frontend y API se ejecutan en la máquina de cada integrante con un archivo .env propio y credenciales de prueba.
- Producción / demostración: los tres nodos se publican de forma independiente desde el repositorio de GitHub.

### Consideraciones de seguridad y calidad

- Las credenciales del proveedor residen solo en el servidor de aplicación y nunca llegan al navegador.
- Toda la comunicación usa HTTPS y la API restringe CORS al origen del frontend.
- El timeout de 3 s al proveedor permite cumplir el límite de 5 s de RNF-02 y ofrecer reintento (RN108).
- Cada canción se muestra con artista, álbum y proveedor de origen (RFX-01).

---

> [🏠 Inicio (README)](../README.md) · [📖 Documentación completa](DOCUMENTACION_COMPLETA.md) · [⬅️ 3. Modelo de Análisis](03-modelo-analisis.md)
