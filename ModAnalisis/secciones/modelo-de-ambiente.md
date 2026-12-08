> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](../../Requerimientos/secciones/gestion-del-proyecto.md) · [Siguiente ➡️](modelo-de-contexto.md)

# Modelo de ambiente

El modelo de ambiente identifica y describe los elementos externos que interactúan con FindMus, así como las interfaces y restricciones que estos imponen al sistema. Su objetivo es delimitar la frontera del sistema, es decir, qué es responsabilidad de FindMus y qué pertenece a su entorno, y servir como base para el modelo de contexto y para la especificación de requerimientos. Este modelo es consistente con la arquitectura descrita en la sección de Planeación y con la tabla de actores.

![Figura 1. Diagrama de ambiente del sistema FindMus](../images/image6.png)

## Elementos del ambiente

A partir del diagrama anterior, se identifican cinco elementos que constituyen el ambiente del sistema. La siguiente tabla describe cada uno, especificando su naturaleza y el tipo de interacción que mantiene con FindMus.

| Elemento | Tipo | Descripción | Interacción con FindMus |
| --- | --- | --- | --- |
| Usuario Visitante | Actor primario | Oyente que busca descubrir música sin autenticarse (RN101) | Responde quiz, recibe recomendación, expande playlist, reinicia quiz |
| API Spotify/Last.fm | Sistema externo | Proveedor de catálogo musical y reproductor embebido | Provee canciones, artistas, portadas, URIs de reproducción |
| Equipo de Desarrollo | Actor de soporte | Diseñadores y desarrolladores del proyecto | Construye, prueba, despliega y mantiene la aplicación |
| Profesora / evaluadores | Actor de validación | Stakeholders académicos | Validan el cumplimiento metodológico y funcional |
| Navegador Web | Canal de interacción | Entorno de ejecución del cliente | Ejecuta la interfaz responsiva (RNF-01) |

## Interfaces

Conocer los elementos del ambiente no es suficiente; es necesario especificar qué información fluye entre ellos. La siguiente tabla detalla las entradas y salidas de cada elemento externo, así como el protocolo o formato en el que se realiza el intercambio.

| Elemento externo | Entrada a FindMus | Salida de FindMus | Formato/Protocolo |
| --- | --- | --- | --- |
| Usuario Visitante | Respuestas del quiz, clics en botones. | Preguntas del quiz, canción recomendada, playlist, mensajes de error. | HTTP/HTTPS (navegador). |
| API Spotify/Last.fm | JSON con canciones, artistas, portadas, URIs. | Consultas de búsqueda y solicitudes de metadatos. | REST/JSON (RNF-03). |
| Equipo de Desarrollo | Código, configuraciones, credenciales. | Logs, métricas, documentación. | Repositorio Git, CI/CD. |
| Profesora/Evaluadores | Criterios de evaluación, retroalimentación. | Documentación, demostraciones, resultados. | Entrega académica |

## Restricciones ambientales

El entorno no solo provee datos, también impone límites. Las siguientes restricciones provienen de las reglas de negocio y condicionan el comportamiento del sistema; se listan a continuación junto con su origen y la implicación que tienen para FindMus.

| Restricción ambiental | Origen | Implicación para FindMus |
| --- | --- | --- |
| La playlist solo se genera si la API devuelve ≥ 5 canciones afines. | RN104 | Dependencia de la disponibilidad del catálogo externo. |
| La reproducción se limita al widget embebido del proveedor. | RN105 | FindMus no aloja audio propio. |
| Si la API falla, el sistema debe informar y ofrecer reintentar. | RN108 | El ambiente puede fallar; el sistema debe ser resiliente. |
| Los datos del quiz no se persisten más allá de la sesión. | RN106 | Límite de privacidad impuesto por el diseño. |
| Obligación de atribuir derechos de autor. | RFX-01 | Restricción legal del entorno. |
| El usuario visitante no requiere autenticación. | RN101 | El flujo principal no depende de sesión. |

## Supuestos y dependencias externas

S-01. El usuario tiene acceso a un navegador web moderno con conexión a una red de internet estable.

S-02. La API de Spotify o Last.fm está disponible y responde en tiempos compatibles con el RNF-02.

S-03. El equipo cuenta con credenciales válidas para la API externa, gestionadas en el servidor.

S-04. El proveedor permite el uso de widget embebido conforme a sus términos.

S-05. El usuario comprende el idioma español.

## Trazabilidad

Finalmente, para garantizar que el modelo de ambiente no sea un artefacto aislado, la siguiente tabla vincula cada elemento del entorno con los requerimientos y reglas de negocio que lo justifican.

| Elemento del ambiente | RF relacionado | RNF relacionado | RN relacionada |
| --- | --- | --- | --- |
| Usuario Visitante | RF-01, RF-02, RF-03, RF-04 | RNF-01 | RN101, RN102, RN103 |
| API Spotify/Last.fm | RF-02, RF-03 | RNF-02, RNF-03 | RN104, RN105, RN108 |
| Equipo de Desarrollo | Todos | RNF-03 | — |
| Profesora/Evaluadores | Todos | — | — |

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](../../Requerimientos/secciones/gestion-del-proyecto.md) · [Siguiente ➡️](modelo-de-contexto.md)
