/**
 * Gestión de sesión anónima del visitante (RN101, Supuesto 14.7) y estado efímero del quiz (RN106).
 * Las respuestas del quiz nunca se escriben en localStorage ni bases persistentes.
 */

const VISITOR_ID_KEY = 'findmus_visitante_id';
const VISITOR_NAME_KEY = 'findmus_visitante_nombre';
const VISITOR_GENDER_KEY = 'findmus_visitante_genero';
const FAVORITES_KEY = 'findmus_favoritos_locales';
const HISTORY_FALLBACK_KEY = 'findmus_historial_local';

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
  return localStorage.getItem(VISITOR_NAME_KEY) || 'Minerva';
}

export function guardarNombreVisitante(nombre) {
  const limpio = (nombre || '').trim();
  if (!limpio) {
    localStorage.removeItem(VISITOR_NAME_KEY);
    return 'Minerva';
  }
  localStorage.setItem(VISITOR_NAME_KEY, limpio.slice(0, 28));
  return limpio.slice(0, 28);
}

export function obtenerPreferenciaGenero() {
  return localStorage.getItem(VISITOR_GENDER_KEY) || 'auto';
}

export function guardarPreferenciaGenero(pref = 'auto') {
  localStorage.setItem(VISITOR_GENDER_KEY, pref);
  return pref;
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
