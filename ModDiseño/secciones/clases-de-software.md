> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-interaccion-dinamico.md) · [Siguiente ➡️](definicion-de-componentes-de-software.md)

# Clases de software

## Descripción

El diagrama de clases UML describe la estructura estática del software de FindMus: sus clases, atributos, operaciones y relaciones. Se deriva del modelo CRC y su diagrama de colaboración (Figura 3), del diccionario de datos y del estilo arquitectónico en capas con MVC (sección 10), y los refina hasta un nivel implementable en JavaScript (React en el cliente; Node.js y Express en el servidor).

Los nombres de las clases respetan el modelo CRC: Quiz, Pregunta, Respuesta, PerfilMusical, EtiquetaSemilla, MotorRecomendacion, Cancion, Playlist, Historial, ClienteAPIExterna, RepositorioHistorial y GestorErrores. Estos mismos nombres se usan en el modelo de objetos de la sección 11 (Quiz, Historial y ClienteAPIExterna). A las doce clases del CRC se añaden las clases de diseño necesarias para implementarlas: controladores REST, adaptadores por proveedor, la enumeración TipoPlaylist, RegistroHistorial y las clases de la interfaz web.

Notación: − privado, + público; estereotipos «controller», «domain service», «support service», «adapter», «repository», «interface», «value object» y «enumeration»; rombo negro = composición, rombo blanco = agregación, flecha discontinua abierta = dependencia, flecha discontinua con triángulo hueco = realización. Los colores siguen la leyenda del CRC (azul entidad, verde value object, naranja servicio de dominio, morado infraestructura).

## Clases de dominio

Quiz, respuestas y perfil musical

Quiz compone de 3 a 5 Preguntas (RF-01) y valida que todas estén respondidas antes de continuar (RN102). Cada Respuesta se traduce a una EtiquetaSemilla, un value object inmutable, según la tabla única de RN109, y con esas etiquetas Quiz construye el PerfilMusical que recibirá el motor. Quiz puede reiniciarse (RF-04). Ni las respuestas ni el perfil se persisten (RN106).

![Figura 14.1. Clases de dominio: quiz y perfil musical](../images/image13.png)

**Figura 14.1. Clases de dominio: quiz y perfil musical.**

Canción, playlist e historial

Cancion guarda los metadatos del proveedor, incluido su origen (RFX-01). Playlist agrega al menos 5 canciones afines (RN104) y puede ser derivada de una canción principal (RN107) o histórica (RF-05). Historial registra cada recomendación mediante RegistroHistorial, que conserva solo metadatos de la canción y nunca el quiz (RN106).

![Figura 14.2. Clases de dominio: canción, playlist e historial](../images/image14.png)

**Figura 14.2. Clases de dominio: canción, playlist e historial.**

## Servicios e infraestructura

MotorRecomendacion es un servicio de dominio independiente del proveedor musical (RNF-03): obtiene candidatas mediante la interfaz ClienteAPIExterna, calcula afinidad y novedad (RN103) y genera la playlist cuando hay al menos 5 canciones, usando la principal como semilla (RN104, RN107). ClienteSpotify y ClienteLastFm implementan la interfaz, guardan las credenciales solo en el servidor y aplican un tiempo de espera de 3 s. Los fallos se notifican a GestorErrores (RN108), que también informa preguntas faltantes (RN102) y playlists con menos de 5 canciones (RN104). RepositorioHistorial persiste el historial en el navegador mediante localStorage.

![Figura 14.3. Servicios de dominio e infraestructura](../images/image15.png)

**Figura 14.3. Servicios de dominio e infraestructura.**

## Clases de control

Cada controlador atiende los endpoints de la API REST (sección 15.5), valida la petición y delega en las clases de dominio y servicio. No contienen reglas de negocio.

![Figura 14.4. Controladores y sus dependencias](../images/image16.png)

**Figura 14.4. Controladores y sus dependencias.**

## Clases de la capa de presentación

La interfaz web se organiza en componentes de React. App enruta entre vistas; QuizPage atiende HU-01, ResultadoPage HU-02 y HU-05, PlaylistPage HU-03 y ReproductorEmbed HU-04. Toda comunicación con el backend se concentra en ApiClient.

![Figura 14.5. Clases de la capa de presentación (React)](../images/image17.png)

**Figura 14.5. Clases de la capa de presentación (React).**

## Catálogo de clases y trazabilidad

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

## Supuestos de diseño

- Historial anónimo. Al no haber autenticación (RN101), el historial se guarda únicamente en el navegador del visitante, sin identificador ni datos personales.
- Persistencia mínima. El historial solo almacena metadatos de canciones. El perfil musical y las respuestas no se guardan (RN106), por lo que el modelo no incluye persistencia de perfiles.
- Parámetros del motor. pesoAfinidad y pesoNovedad son configurables y se calibrarán con el grupo piloto.
- Tiempo de espera. El timeout de 3 s hacia el proveedor (RN108) forma parte del presupuesto de 5 s de RNF-02.

---

> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-interaccion-dinamico.md) · [Siguiente ➡️](definicion-de-componentes-de-software.md)
