// backend/src/controllers/findmusController.js
import { ClienteYouTube } from '../services/ClienteYouTube.js';
import { MotorRecomendacion } from '../services/MotorRecomendacion.js';
import { RegistroHistorial } from '../models/RegistroHistorial.js';
import { isDbConnected } from '../config/db.js';

const historialMemoria = [];

const getMotor = () => {
  const cliente = new ClienteYouTube(process.env.YOUTUBE_API_KEY);
  return new MotorRecomendacion(cliente);
};

// POST /api/recomendaciones
export const generarRecomendacion = async (req, res) => {
  try {
    const { respuestas, visitanteId = 'anonimo' } = req.body;
    const requeridas = ['resp_textura', 'resp_epoca', 'resp_valor', 'resp_descubrimiento', 'resp_rechazo'];

    // RN102: Validar completitud de las 5 preguntas
    const faltante = requeridas.findIndex((campo) => !respuestas || !respuestas[campo]);
    if (faltante !== -1) {
      return res.status(400).json({
        ok: false,
        mensaje: `Falta responder la pregunta ${faltante + 1}`
      });
    }

    const motor = getMotor();
    const cancion = await motor.recomendar(respuestas);

    // RF-05 y RN106: Guardar SOLO metadatos de la canción (nunca el quiz)
    const registro = { visitanteId, ...cancion, fechaRecomendacion: new Date() };
    if (isDbConnected()) {
      await RegistroHistorial.create(registro);
    } else {
      historialMemoria.unshift(registro);
    }

    return res.json({ ok: true, cancion });
  } catch (error) {
    const status = error.code === 'API_EXTERNA_FALLO' ? 503 : 500;
    return res.status(status).json({
      ok: false,
      mensaje: error.message || 'Error al generar recomendación'
    });
  }
};

// POST /api/playlists/expandir
export const expandirPlaylist = async (req, res) => {
  try {
    const { trackId } = req.body;
    if (!trackId) {
      return res.status(400).json({ ok: false, mensaje: 'Se requiere trackId como semilla' });
    }

    const motor = getMotor();
    const playlist = await motor.generarPlaylist(trackId);
    return res.json({ ok: true, playlist });
  } catch (error) {
    const status = error.code === 'INSUFICIENTES_SIMILARES' ? 422 : 503;
    return res.status(status).json({ ok: false, mensaje: error.message });
  }
};

// GET /api/historial?visitanteId=...
export const consultarHistorial = async (req, res) => {
  try {
    const visitanteId = req.query.visitanteId || 'anonimo';
    let registros = [];

    if (isDbConnected()) {
      registros = await RegistroHistorial.find({ visitanteId }).sort({ fechaRecomendacion: -1 }).lean();
    } else {
      registros = historialMemoria.filter((r) => r.visitanteId === visitanteId);
    }

    return res.json({ ok: true, registros });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al consultar historial' });
  }
};

// POST /api/playlists/historica
export const generarPlaylistHistorica = async (req, res) => {
  try {
    const visitanteId = req.body.visitanteId || 'anonimo';
    const registros = isDbConnected()
      ? await RegistroHistorial.find({ visitanteId }).sort({ fechaRecomendacion: -1 }).lean()
      : historialMemoria.filter((r) => r.visitanteId === visitanteId);

    if (registros.length === 0) {
      return res.status(404).json({ ok: false, mensaje: 'Aún no hay recomendaciones previas.' });
    }

    return res.json({
      ok: true,
      playlist: {
        playlistId: crypto.randomUUID(),
        tipo: 'HISTORICA',
        semillaTrackId: null,
        canciones: registros,
        totalPistas: registros.length,
        fechaCreacion: new Date().toISOString()
      }
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al generar playlist histórica' });
  }
};