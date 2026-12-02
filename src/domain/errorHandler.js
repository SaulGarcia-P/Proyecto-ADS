/**
 * GestorErrores en capa de presentación (RN102, RN104, RN108).
 */

export function crearMensajePreguntaFaltante(faltantes) {
  if (!faltantes || faltantes.length === 0) return null;
  if (faltantes.length === 1) {
    return `Falta responder la pregunta ${faltantes[0]}. Completa todas las preguntas para calcular tu recomendación.`;
  }
  return `Faltan por responder las preguntas ${faltantes.join(', ')}.`;
}

export function crearMensajeFalloAPI(error) {
  if (error?.name === 'AbortError' || error?.code === 'TIMEOUT') {
    return 'El servicio musical tardó más de 3 segundos en responder. Puedes reintentar sin perder tus respuestas.';
  }
  if (error?.code === 'INSUFFICIENT_TRACKS') {
    return 'No fue posible generar la playlist porque el catálogo devolvió menos de 5 canciones afines. Puedes reiniciar el quiz o probar otra combinación.';
  }
  return error?.message || 'No pudimos conectar con el servicio de música. Intenta de nuevo.';
}

export const MENSAJE_MENOS_DE_CINCO =
  'No fue posible generar la playlist porque se encontraron menos de 5 canciones afines a la canción seleccionada. Te sugerimos reiniciar el quiz para descubrir otra canción.';
