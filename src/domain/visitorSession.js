/**
 * Gestión de la sesión única de Invitado y almacenamiento local de historial/favoritos.
 * Las respuestas del quiz viven únicamente en memoria durante la sesión actual.
 */

const VISITOR_ID_KEY = 'findmus_visitante_id';
const VISITOR_NAME_KEY = 'findmus_visitante_nombre';
const FAVORITES_KEY = 'findmus_favoritos_locales';
const HISTORY_FALLBACK_KEY = 'findmus_historial_local';

// Limpia posibles restos de sesiones previas (p. ej. perfiles anteriores)
export function limpiarSesionesLegacy() {
  try {
    localStorage.removeItem('findmus_usuarios_locales');
    localStorage.removeItem('findmus_sesion_activa');
    localStorage.removeItem('findmus_visitante_genero');
    const savedName = localStorage.getItem(VISITOR_NAME_KEY);
    if (savedName === 'Minerva' || savedName === 'Saúl' || savedName === 'Saul') {
      localStorage.removeItem(VISITOR_NAME_KEY);
    }
  } catch {
    // Ignorar errores de almacenamiento
  }
}

export function generarUuidV4() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function obtenerVisitanteId() {
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id = generarUuidV4();
    localStorage.setItem(VISITOR_ID_KEY, id);
  }
  return id;
}

export function obtenerNombreVisitante() {
  const guardado = localStorage.getItem(VISITOR_NAME_KEY);
  if (!guardado || guardado === 'Minerva' || guardado === 'Saúl' || guardado === 'Saul') {
    return 'Invitado';
  }
  return guardado;
}

export function guardarNombreVisitante(nombre) {
  const limpio = (nombre || '').trim();
  if (!limpio) {
    localStorage.removeItem(VISITOR_NAME_KEY);
    return 'Invitado';
  }
  localStorage.setItem(VISITOR_NAME_KEY, limpio.slice(0, 28));
  return limpio.slice(0, 28);
}

export function cargarFavoritosLocales() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function guardarFavoritosLocales(lista) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(lista));
  } catch {
    // Ignorar errores de cuota de almacenamiento
  }
}

export function cargarHistorialFallback() {
  try {
    const raw = localStorage.getItem(HISTORY_FALLBACK_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function guardarRegistroHistorialFallback(cancion) {
  try {
    const actuales = cargarHistorialFallback();
    const nuevoRegistro = {
      trackId: cancion.trackId,
      titulo: cancion.titulo,
      artista: cancion.artista,
      album: cancion.album,
      portadaUrl: cancion.portadaUrl,
      embedUrl: cancion.embedUrl,
      uri: cancion.uri,
      descMood: cancion.descMood,
      provOrig: cancion.provOrig,
      externalUrl: cancion.externalUrl,
      duracionSeg: cancion.duracionSeg,
      fechaRecomendacion: new Date().toISOString(),
    };
    const deduplicado = [
      nuevoRegistro,
      ...actuales.filter((item) => item.trackId !== cancion.trackId),
    ].slice(0, 30);
    localStorage.setItem(HISTORY_FALLBACK_KEY, JSON.stringify(deduplicado));
    return deduplicado;
  } catch {
    return [];
  }
}
