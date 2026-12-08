> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](../../ModAnalisis/secciones/flujo-de-navegacion-usando-iu.md) · [Siguiente ➡️](modelo-de-objetos.md)

# Definición del estilo arquitectónico

## Estilo arquitectónico seleccionado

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

## Justificación del estilo arquitectónico

La arquitectura cliente-servidor por capas se considera adecuada para FindMus debido a que el proyecto requiere procesar información proveniente del usuario, aplicar reglas de recomendación y consultar servicios externos.

La separación de responsabilidades ofrece las siguientes ventajas:

- Mantenibilidad: permite modificar el algoritmo de recomendación sin alterar la interfaz.
- Escalabilidad: facilita incorporar nuevas funcionalidades, como nuevos cuestionarios o proveedores musicales.
- Seguridad: evita exponer credenciales privadas de las API en el navegador.
- Reutilización: los componentes de recomendación pueden utilizarse desde diferentes funcionalidades.
- Flexibilidad: permite sustituir Spotify por Last.fm u otro proveedor sin reconstruir todo el sistema.
- Pruebas: facilita evaluar cada capa de manera independiente.

---

> [🏠 Inicio (README)](../../README.md) · [📂 4. Modelo de Diseño](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](../../ModAnalisis/secciones/flujo-de-navegacion-usando-iu.md) · [Siguiente ➡️](modelo-de-objetos.md)
