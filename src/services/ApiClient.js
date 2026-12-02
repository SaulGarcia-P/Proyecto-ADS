import { QUIZ_PREGUNTAS } from '../domain/quizData.js';
import {
  cargarHistorialFallback,
  guardarRegistroHistorialFallback,
  obtenerVisitanteId,
} from '../domain/visitorSession.js';
import {
  CATALOGO_LOCAL,
  generarPlaylistDesdeSemillaLocal,
  recomendarCancionLocal,
} from './mockCatalog.js';

/**
 * ApiClient — Capa de comunicación REST con el backend de FindMus (Secciones 14.5 y 15.5).
 * Implementa timeout de 3s (RN108), manejo resiliente de errores y respaldo automático en modo demo.
 */
class ApiClient {
  constructor(baseUrl = import.meta.env?.VITE_API_BASE_URL || '/api') {
    this.baseUrl = baseUrl;
    this.timeoutMs = 3000;
    this.mode = import.meta.env?.VITE_API_MODE || 'demo'; // 'demo' | 'auto' | 'live'
    this.qaSimulation = {
      simulateApiError: false,
      simulateUnderFive: false,
    };
    this.lastServedSource = 'demo';
  }

  setMode(mode) {
    this.mode = mode;
  }

  setQaSimulation(partial) {
    this.qaSimulation = { ...this.qaSimulation, ...partial };
  }

  async _fetchWithTimeout(endpoint, options = {}) {
    if (this.qaSimulation.simulateApiError) {
      const err = new Error('Simulación QA activa: fallo de comunicación con API externa (RN108).');
      err.code = 'TIMEOUT';
      throw err;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
        ...options,
        signal: controller.signal,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.message || `Error HTTP ${response.status} del servidor.`);
      }

      this.lastServedSource = 'api';
      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        const timeoutErr = new Error('Tiempo de espera de 3 segundos agotado.');
        timeoutErr.code = 'TIMEOUT';
        throw timeoutErr;
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  async _withFallback(liveFn, fallbackFn) {
    if (this.qaSimulation.simulateApiError) {
      const err = new Error('No pudimos conectar con el servicio de música. Intenta de nuevo.');
      err.code = 'TIMEOUT';
      throw err;
    }

    if (this.mode === 'demo') {
      this.lastServedSource = 'demo';
      await new Promise((r) => setTimeout(r, 260));
      return fallbackFn();
    }

    try {
      return await liveFn();
    } catch (err) {
      if (this.mode === 'live') {
        throw err;
      }
      this.lastServedSource = 'demo';
      return fallbackFn();
    }
  }

  /** GET /api/cuestionario */
  async obtenerCuestionario() {
    return this._withFallback(
      () => this._fetchWithTimeout('/cuestionario', { method: 'GET' }),
      () => ({ preguntas: QUIZ_PREGUNTAS })
    );
  }

  /** POST /api/recomendaciones */
  async enviarRespuestas({ quizId, respuestas, perfilSemilla, historialReciente = [] }) {
    const visitanteId = obtenerVisitanteId();
    return this._withFallback(
      () =>
        this._fetchWithTimeout('/recomendaciones', {
          method: 'POST',
          body: JSON.stringify({ quizId, visitanteId, respuestas, perfilSemilla }),
        }),
      () => {
        const excluir = historialReciente.slice(0, 2).map((h) => h.trackId);
        const cancion = recomendarCancionLocal(perfilSemilla, excluir);
        guardarRegistroHistorialFallback(cancion);
        const preview = generarPlaylistDesdeSemillaLocal(cancion.trackId).canciones.slice(0, 5);
        return {
          cancion,
          playlistPreview: preview,
          moodLabel: perfilSemilla.moodLabel,
        };
      }
    );
  }

  /** POST /api/playlists/expandir */
  async solicitarPlaylist(trackId) {
    const visitanteId = obtenerVisitanteId();
    const playlist = await this._withFallback(
      () =>
        this._fetchWithTimeout('/playlists/expandir', {
          method: 'POST',
          body: JSON.stringify({ trackId, visitanteId }),
        }),
      () =>
        generarPlaylistDesdeSemillaLocal(trackId, {
          forzarMenosDeCinco: this.qaSimulation.simulateUnderFive,
        })
    );

    if (!playlist?.canciones || playlist.canciones.length < 5) {
      const err = new Error('Menos de 5 canciones afines disponibles (RN104).');
      err.code = 'INSUFFICIENT_TRACKS';
      throw err;
    }

    return playlist;
  }

  /** GET /api/historial */
  async obtenerHistorial() {
    const visitanteId = obtenerVisitanteId();
    return this._withFallback(
      () => this._fetchWithTimeout(`/historial?visitanteId=${encodeURIComponent(visitanteId)}`, { method: 'GET' }),
      () => ({ registros: cargarHistorialFallback() })
    );
  }

  /** POST /api/playlists/historica */
  async solicitarPlaylistHistorica() {
    const visitanteId = obtenerVisitanteId();
    return this._withFallback(
      () =>
        this._fetchWithTimeout('/playlists/historica', {
          method: 'POST',
          body: JSON.stringify({ visitanteId }),
        }),
      () => {
        const registros = cargarHistorialFallback();
        const canciones = registros.map((reg) => {
          const full = CATALOGO_LOCAL.find((c) => c.trackId === reg.trackId);
          return full ? { ...full, ...reg } : reg;
        });
        return {
          playlistId: `pl-hist-${Date.now()}`,
          tipo: 'HISTORICA',
          semillaTrackId: null,
          canciones,
          totalPistas: canciones.length,
          fechaCreacion: new Date().toISOString(),
        };
      }
    );
  }
}

export const apiClient = new ApiClient();
export default ApiClient;
