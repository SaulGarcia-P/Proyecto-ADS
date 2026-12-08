> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](definicion-de-componentes-de-software.md)

# Modelo de despliegue

## Descripción

El diagrama de despliegue UML describe la arquitectura física de FindMus: los nodos y entornos de ejecución, los artefactos instalados en cada uno y las rutas de comunicación. Se alinea con los elementos del modelo de ambiente (navegador web, API Spotify/Last.fm y Equipo de Desarrollo con repositorio Git y CI/CD) y con los componentes de la sección 15.

El documento base no fija un proveedor de alojamiento, por lo que el modelo usa nodos genéricos. En el Sprint 3 pueden asignarse a servicios concretos (por ejemplo, Vercel o Netlify para el frontend y Render o Railway para la API) sin modificar el diseño.

## Diagrama de despliegue

![Figura 16.1. Diagrama de despliegue de FindMus](../images/image20.png)

**Figura 16.1. Diagrama de despliegue de FindMus.**

## Nodos y artefactos

| Nodo | Entorno de ejecución | Artefactos y descripción |
| --- | --- | --- |
| Dispositivo del usuario (PC o móvil) | Navegador web moderno (S-01) | findmus-frontend: SPA de React (index.html, bundle.js, estilos.css).<br>Spotify Embed: iframe del reproductor (RN105). localStorage: historial de recomendaciones. |
| Servidor web estático / CDN | Servidor de archivos estáticos | findmus-frontend/dist: build de producción de la interfaz web. |
| Servidor de aplicación | Node.js (LTS) | findmus-api: API REST con Express.<br>.env: credenciales del proveedor y puerto; no se versiona (S-03). |
| Repositorio de código (GitHub) | Plataforma Git y CI/CD | Código fuente y pipeline que construye y despliega el frontend y la API. |
| Servicios externos (nube) | Infraestructura del proveedor (S-02, S-04) | Spotify Web API / Last.fm API y servidor del widget Embed. |

## Rutas de comunicación

| Origen | Destino | Protocolo | Descripción |
| --- | --- | --- | --- |
| Navegador | Servidor estático | HTTPS (443) | Descarga de la SPA y sus recursos. |
| Navegador (SPA) | Servidor de aplicación | HTTPS (443), REST/JSON | Envío del quiz; solicitud de playlist e historial. |
| Navegador (iframe) | Servidor del widget | HTTPS (443) | Reproducción embebida (RN105). |
| Servidor de aplicación | API del proveedor | HTTPS (443), REST/JSON, OAuth 2.0 | Búsqueda de canciones; timeout de 3 s (RN108). |
| Repositorio GitHub | Servidores estático y de aplicación | CI/CD (despliegue) | Publicación de nuevas versiones por el Equipo de Desarrollo. |

## Ambientes de despliegue

- Desarrollo (local): frontend y API se ejecutan en la máquina de cada integrante con un archivo .env propio y credenciales de prueba.
- Producción / demostración: los tres nodos se publican de forma independiente desde el repositorio de GitHub.

## Consideraciones de seguridad y calidad

- Las credenciales del proveedor residen solo en el servidor de aplicación y nunca llegan al navegador.
- Toda la comunicación usa HTTPS y la API restringe CORS al origen del frontend.
- El timeout de 3 s al proveedor permite cumplir el límite de 5 s de RNF-02 y ofrecer reintento (RN108).
- Cada canción se muestra con artista, álbum y proveedor de origen (RFX-01).

---

> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](definicion-de-componentes-de-software.md)
