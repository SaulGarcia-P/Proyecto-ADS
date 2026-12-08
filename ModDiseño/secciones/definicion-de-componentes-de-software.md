> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](clases-de-software.md) · [Siguiente ➡️](modelo-de-despliegue.md)

# Definición de componentes de software

## Descripción

El diagrama de componentes UML muestra las unidades de software de FindMus, sus interfaces provistas y requeridas y su colaboración. Es la vista intermedia entre las clases (sección 14) y su instalación física (sección 16) y desarrolla el Nivel 2 del modelo C4 (contenedores) anunciado en el modelo de contexto. Los elementos externos coinciden con los del modelo de ambiente: el visitante con su navegador, y la API de Spotify/Last.fm.

## Vista general del sistema

FindMus consta de dos componentes propios (interfaz web y API REST) y dos servicios externos (API del proveedor y widget embebido). La interfaz web nunca accede directamente a la API del proveedor: todo pasa por la API REST, que protege las credenciales (S-03).

![Figura 15.1. Diagrama de componentes: vista general](../images/image18.png)

**Figura 15.1. Diagrama de componentes: vista general.**

## Componentes del backend

Los componentes del backend agrupan las clases de la sección 14 y se comunican solo mediante interfaces (IQuiz, IRecomendacion, IHistorial, IClienteAPIExterna, IRepositorio, IErrores). Así, el proveedor musical puede sustituirse sin afectar la lógica de negocio.

![Figura 15.2. Diagrama de componentes: descomposición del backend](../images/image19.png)

**Figura 15.2. Diagrama de componentes: descomposición del backend.**

## Catálogo de componentes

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

## Interfaz REST de la API

La API intercambia JSON sobre HTTPS. Se propone el siguiente conjunto de endpoints, que cubre los cinco requerimientos funcionales:

| Método | Ruta | Descripción | Trazabilidad |
| --- | --- | --- | --- |
| GET | /api/cuestionario | Devuelve las preguntas y opciones del quiz. | RF-01, HU-01 |
| POST | /api/recomendaciones | Recibe las respuestas, valida, genera el perfil y devuelve la canción principal; devuelve el resultado; el navegador lo registra en el historial local. | RF-02, RN102, RN103, HU-02, HU-05 |
| POST | /api/playlists/expandir | Recibe el trackId de la canción principal y devuelve la playlist derivada (≥ 5). | RF-03, RN104, RN107, HU-03 |
| POST | /api/playlists/historica | Construye una playlist con las recomendaciones previas. | RF-05 |

El reinicio del quiz (RF-04) se resuelve en el cliente, sin llamada a la API, ya que las respuestas no se persisten (RN106).

---

> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](clases-de-software.md) · [Siguiente ➡️](modelo-de-despliegue.md)
