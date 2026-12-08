> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](diccionario-de-datos.md) · [Siguiente ➡️](modelo-de-comportamiento.md)

# Especificación de requerimientos

La presente sección detalla de manera formal e inequívoca los requerimientos funcionales, no funcionales y restricciones legales del sistema FindMus, estableciendo sus condiciones de operación, entradas, salidas, manejo de excepciones y trazabilidad con las reglas de negocio e historias de usuario definidas previamente. Esta especificación constituye el contrato técnico entre el Modelo de Análisis y el Modelo de Diseño.

## Especificación detallada de requerimientos funcionales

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

## Especificación de requerimientos no funcionales y restricciones

| ID | Atributo o Categoría | Criterio de aceptación medible | Mecanismo de Cumplimiento | Trazabilidad |
| --- | --- | --- | --- | --- |
| RNF-01 | Usabilidad y simplicidad | El flujo completo (responder las 5 preguntas y visualizar la canción recomendada) debe completarse en menos de 120 segundos (2 minutos). La interfaz debe adaptarse correctamente a resoluciones desde 360 px (móvil) hasta 1920 px (escritorio). | Diseño web responsivo (CSS Grid/Flexbox), cuestionario de 5 pasos sin registro obligatorio (RN101) y controles de acción directos. | CNF-01, HU-01, RN101. |
| RNF-02 | Rendimiento / Tiempo de Respuesta | El tiempo transcurrido desde que el usuario envía el quiz hasta que se despliega la recomendación en pantalla no debe exceder los 5.0 segundos en condiciones normales de red. | Presupuesto de latencia acotado: máximo 3.0 s de timeout en la petición hacia la API musical externa y ≤ 2.0 s para procesamiento interno y renderizado. | CNF-02, RN108. |
| RNF-03 | Mantenibilidad e Interoperabilidad | 100 % de los mensajes intercambiados entre cliente, servidor y API externa deben utilizar formato JSON sobre HTTP/HTTPS. El cambio de proveedor musical no debe requerir modificaciones en la capa de presentación. | Arquitectura cliente-servidor en capas con desacoplamiento mediante la interfaz ClienteAPIExterna y normalización de objetos Cancion. | CNF-03, RF-02, RF-03, RF-05. |
| RFX-01 | Cumplimiento Legal y Copyright | 100 % de las pistas mostradas deben desplegar explícitamente título, artista, álbum y plataforma de origen (Prov_orig), con enlace externo oficial. 0 archivos de audio protegidos alojados en el servidor propio. | Atribución visible en tarjetas y reproductor, y delegación estricta de la reproducción de audio al widget embebido (iframe) del proveedor externo (RN105). | CNF-04, RN105. |

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](diccionario-de-datos.md) · [Siguiente ➡️](modelo-de-comportamiento.md)
