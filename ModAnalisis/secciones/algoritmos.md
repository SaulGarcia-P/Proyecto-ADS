> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-comportamiento.md) · [Siguiente ➡️](flujo-de-navegacion-usando-iu.md)

# Algoritmos

A base de el establecimiento de reglas de negocio y requerimientos que condicionan el algoritmo central: RN102, RN103, RN104, RN107, RN109 y RF-05. Con base en ellas, se propone documentar el algoritmo con los tres artefactos complementarios como lo son, diagrama de flujo para la lógica de decisión, pseudocódigo para la precisión del calculo y un diagrama de actividades UML para el flujo de actividades entre capas.

## Diagrama de Flujo

Distingue el flujo principal que va desde la carga del quiz hasta la generación de la playlist y el registro en el historial local.

![Diagrama de flujo del algoritmo de recomendación FindMus](../images/image10.png)

## Pseudocódigo

Se documenta el algoritmo central del backend, el cual implementa la combinación de afinidad con el perfil y novedad musical descrita en el documento (Nivel 3: "el motor no debería limitarse a seleccionar la canción más parecida").

```text
ALGORITMO GenerarRecomendacion(respuestasQuiz)
// --- 1. Validación (RN102) ---
SI longitud(respuestasQuiz) < NUM_PREGUNTAS ENTONCES
DEVOLVER Error("Falta responder al menos una pregunta")
FIN SI
// --- 2. Conversión a etiquetas semilla (RN109) ---
perfil.genero  ← TABLA_GENERO[respuestasQuiz.q1]
perfil.energia ← TABLA_ENERGIA[respuestasQuiz.q3]
perfil.epoca   ← TABLA_EPOCA[respuestasQuiz.q2]
perfil.mood    ← TABLA_MOOD[respuestasQuiz.q3]
perfil.rechazo ← TABLA_RECHAZO[respuestasQuiz.q5]   // filtro negativo
SI perfil NO ES válido ENTONCES
DEVOLVER Error("Perfil musical no válido")
FIN SI
// --- 3. Consulta al proveedor externo (RN108) ---
candidatos ← API_EXTERNA.buscarCanciones(
genero  = perfil.genero,
epoca   = perfil.epoca,
mood    = perfil.mood,
limite  = MAX_CANDIDATOS
)
SI candidatos = NULL O candidatos.vacio ENTONCES
DEVOLVER Error("El servicio de música no respondió. Reintente.")
FIN SI
// --- 4. Filtro por rechazo explícito ---
candidatos ← FILTRAR(candidatos, c → c.genero ≠ perfil.rechazo)
SI candidatos.vacio ENTONCES
DEVOLVER Error("No hay canciones compatibles con su perfil")
FIN SI
// --- 5. Puntuación: afinidad + novedad ---
PARA CADA c EN candidatos HACER
afinidad(c) ← (0.40 × coincideGenero(c, perfil.genero))
+ (0.30 × coincideEpoca(c, perfil.epoca))
+ (0.20 × coincideEnergia(c, perfil.energia))
+ (0.10 × coincideMood(c, perfil.mood))
novedad(c)  ← 1 − popularidadNormalizada(c)
// favorece artistas/épocas poco explorados
puntaje(c)  ← (PESO_AFINIDAD × afinidad(c))
+ (PESO_NOVEDAD  × novedad(c))
FIN PARA
// --- 6. Selección de la canción principal (RN103) ---
ORDENAR candidatos DESCENDENTE POR puntaje
cancionPrincipal ← candidatos[0]
// --- 7. Registro en historial local (RF-05) ---
historial ← localStorage.obtener("historialFindMus") O []
historial.agregar(cancionPrincipal)
localStorage.guardar("historialFindMus", historial)
DEVOLVER cancionPrincipal
FIN ALGORITMO
ALGORITMO ExpandirAPlaylist(cancionPrincipal)
// --- La playlist se deriva de la semilla (RN107) ---
afines ← API_EXTERNA.buscarSimilares(
semilla    = cancionPrincipal.id,
limite     = MAX_PLAYLIST
)
// --- Regla de suficiencia (RN104) ---
SI afines = NULL O longitud(afines) < 5 ENTONCES
DEVOLVER Mensaje("No hay suficientes canciones afines para generar la playlist")
FIN SI
playlist ← [cancionPrincipal] + afines
DEVOLVER playlist   // se muestra con reproductor embed (RN105)
FIN ALGORITMO
ALGORITMO GenerarPlaylistHistorica()
// --- RF-05: playlist con todas las recomendaciones previas ---
historial ← localStorage.obtener("historialFindMus") O []
SI historial.vacio ENTONCES
DEVOLVER Mensaje("Aún no hay recomendaciones guardadas")
FIN SI
playlist ← ELIMINAR_DUPLICADOS(historial, por → id)
DEVOLVER playlist
FIN ALGORITMO
ALGORITMO ReiniciarQuiz()
// --- RF-04: permite volver a empezar en cualquier momento ---
BORRAR respuestas en memoria de la sesión
REDIRIGIR a la pantalla del cuestionario
FIN ALGORITMO
```

Tomando en cuenta que los pesos PESO_AFINIDAD y PESO_NOVEDAD son parámetros ajustables; la combinación garantiza que la recomendación no sea un simple clon del perfil. Por otro lado, el filtro por perfil.rechazo implementa directamente la intención de la RF-01 de capturar “que música produce rechazo absoluto”

## Diagrama de Actividades UML

Este diagrama muestra el reparto de responsabilidades entre el actor Usuario, la capa de presentación/ cliente web y el backend, con los servicios externos como participantes.

![Diagrama de actividades UML de FindMus](../images/image11.png)

---

> [🏠 Inicio (README)](../../README.md) · [📂 3. Modelo de Análisis](../README.md) · [📖 Narrativa completa](../../NARRATIVA_COMPLETA.md) · [⬇️ Descargar .docx](../../narrativaEq4_Los_ADS.docx?raw=1) · [⬅️ Anterior](modelo-de-comportamiento.md) · [Siguiente ➡️](flujo-de-navegacion-usando-iu.md)
