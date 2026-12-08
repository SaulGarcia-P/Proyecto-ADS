import { ClienteYouTube } from '../services/ClienteYouTube.js';
import { MotorRecomendacion } from '../domain/MotorRecomendacion.js';

const clienteYouTube = new ClienteYouTube();
const motor = new MotorRecomendacion(clienteYouTube);

// Respaldo en memoria mientras MongoDB no esté conectado
const memoriaHistorial = new Map();
const memoriaCanciones = new Map();

export const healthCheck = (req, res) => {
  res.json({
    ok: true,
    servicio: 'FindMus Backend API',
    proveedor: 'YouTube Data API v3',
    timestamp: new Date().toISOString(),
  });
};

export const postRecomendaciones = async (req, res) => {
  try {
    const { visitanteId = 'anonimo', respuestas, perfilSemilla } = req.body;

    if (!respuestas || typeof respuestas !== 'object') {
      return res.status(400).json({ ok: false, message: 'Faltan las respuestas del cuestionario.' });
    }

    const historialUsuario = memoriaHistorial.get(visitanteId) || [];
    const resultado = await motor.generarRecomendacion({
      respuestas,
      perfilSemilla,
      historialReciente: historialUsuario.slice(0, 2),
    });

    // Guardar canción principal y preview en caché para poder expandir playlist después
    memoriaCanciones.set(resultado.cancion.trackId, resultado.cancion);
    resultado.playlistPreview.forEach((c) => memoriaCanciones.set(c.trackId, c));

    // Guardar en historial del visitante
    const registro = {
      ...resultado.cancion,
      fechaRecomendacion: new Date().toISOString(),
    };
    memoriaHistorial.set(visitanteId, [registro, ...historialUsuario].slice(0, 50));

    return res.json(resultado);
  } catch (error) {
    console.error('Error en /api/recomendaciones:', error.message);
    return res.status(502).json({
      ok: false,
      message: error.message || 'Error al obtener recomendación desde YouTube.',
    });
  }
};

export const postExpandirPlaylist = async (req, res) => {
  try {
    const { trackId } = req.body;
    if (!trackId) {
      return res.status(400).json({ ok: false, message: 'Se requiere trackId para expandir la playlist.' });
    }

    const semilla = memoriaCanciones.get(trackId) || {
      trackId,
      titulo: 'Indie Chill Mix',
      artista: 'Various Artists',
      genres: ['indie-pop'],
      mood: 'Tranquila',
      year: 2020,
    };

    const playlist = await motor.expandirDesdeSemilla(semilla);
    return res.json(playlist);
  } catch (error) {
    console.error('Error en /api/playlists/expandir:', error.message);
    return res.status(502).json({
      ok: false,
      message: error.message || 'Error al expandir playlist.',
    });
  }
};

export const getHistorial = (req, res) => {
  const visitanteId = req.query.visitanteId || 'anonimo';
  const registros = memoriaHistorial.get(visitanteId) || [];
  return res.json({ registros });
};

export const postPlaylistHistorica = (req, res) => {
  const { visitanteId = 'anonimo' } = req.body;
  const registros = memoriaHistorial.get(visitanteId) || [];

  return res.json({
    playlistId: `pl-hist-${Date.now()}`,
    tipo: 'HISTORICA',
    semillaTrackId: null,
    canciones: registros,
    totalPistas: registros.length,
    fechaCreacion: new Date().toISOString(),
  });
};

export const obtenerCuestionario = (req, res) => {
  return res.json({
    preguntas: [
      {
        numero: 1,
        codigo: 'Resp_tex',
        categoria: 'textura',
        tituloCorto: 'Textura',
        enunciado: '¿Qué textura sonora prefieres?',
        opciones: [
          { letra: 'A', texto: 'Analógica y cálida (vinilos, guitarras crudas).' },
          { letra: 'B', texto: 'Sintética y brillante (sintetizadores, baterías electrónicas, cajas de ritmos).' },
          { letra: 'C', texto: 'Distorsionada y cruda (rock pesado, bajo sucio).' },
          { letra: 'D', texto: 'Pulida y digital (beats, autotune, producción impecable).' },
        ],
      },
      {
        numero: 2,
        codigo: 'Resp_ep',
        categoria: 'epoca',
        tituloCorto: 'Época',
        enunciado: 'La banda sonora de tu vida sería:',
        opciones: [
          { letra: 'A', texto: '60’s: Beatles, Rolling Stones, Bob Dylan.' },
          { letra: 'B', texto: '70’s: Led Zeppelin, Pink Floyd, ABBA.' },
          { letra: 'C', texto: '80’s: Michael Jackson, Madonna, Queen.' },
          { letra: 'D', texto: '90’s: Nirvana, Oasis, Tupac.' },
          { letra: 'E', texto: '00’s: Coldplay, Eminem, Kanye West.' },
          { letra: 'F', texto: '10’s: Bad Bunny, Taylor Swift, Bruno Mars.' },
          { letra: 'G', texto: '20’s: Kendrick Lamar, Drake, Metro Boomin.' },
        ],
      },
      {
        numero: 3,
        codigo: 'Resp_val',
        categoria: 'valor',
        tituloCorto: 'Esencia',
        enunciado: '¿Qué valoras más en una canción?',
        opciones: [
          { letra: 'A', texto: 'Energía rebelde y contestataria.' },
          { letra: 'B', texto: 'Elegancia y sofisticación.' },
          { letra: 'C', texto: 'Fiesta y baile despreocupado.' },
          { letra: 'D', texto: 'Melancolía e introspección.' },
          { letra: 'E', texto: 'Innovación tecnológica y sonora.' },
        ],
      },
      {
        numero: 4,
        codigo: 'Resp_desc',
        categoria: 'descubrimiento',
        tituloCorto: 'Exploración',
        enunciado: '¿Cómo descubres música nueva?',
        opciones: [
          { letra: 'A', texto: 'Algoritmos (Spotify, TikTok, Youtube).' },
          { letra: 'B', texto: 'Recomendación de amigos.' },
          { letra: 'C', texto: 'Radio tradicional.' },
          { letra: 'D', texto: 'Bandas sonoras de películas/series.' },
          { letra: 'E', texto: 'Busco activamente en blogs, foros o la internet.' },
        ],
      },
      {
        numero: 5,
        codigo: 'Resp_rec',
        categoria: 'rechazo',
        tituloCorto: 'Filtro',
        enunciado: '¿Qué música te produce rechazo absoluto?',
        opciones: [
          { letra: 'A', texto: 'Muy comercial/pop de radio.' },
          { letra: 'B', texto: 'Muy ruidosa o pesada.' },
          { letra: 'C', texto: 'Muy antigua o pasada de moda.' },
          { letra: 'D', texto: 'Muy electrónica o sin instrumentos reales.' },
          { letra: 'E', texto: 'Reggaeton o música de fiesta actual.' },
        ],
      },
    ],
  });
};
// Alias para mantener compatibilidad con los nombres de apiRoutes.js
export const estadoServidor = healthCheck;
export const generarRecomendacion = postRecomendaciones;
export const expandirPlaylist = postExpandirPlaylist;
export const consultarHistorial = getHistorial;
export const generarPlaylistHistorica = postPlaylistHistorica;