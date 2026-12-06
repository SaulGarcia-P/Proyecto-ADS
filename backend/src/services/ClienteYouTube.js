const YT_BASE_URL = 'https://www.googleapis.com/youtube/v3';
const TIMEOUT_MS = 3000; // RN108: Timeout de 3 segundos para cumplir RNF-02 de 5s

export class ClienteYouTube {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  async _fetchYouTube(endpoint, params) {
    const url = new URL(`${YT_BASE_URL}/${endpoint}`);
    url.searchParams.set('key', this.apiKey);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(url.toString(), { signal: controller.signal });
      clearTimeout(timer);

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(errBody?.error?.message || `HTTP ${response.status} desde YouTube`);
      }
      return await response.json();
    } catch (error) {
      clearTimeout(timer);
      const err = new Error('No pudimos conectar con el servicio de música (YouTube). Intenta de nuevo.');
      err.code = 'API_EXTERNA_FALLO';
      err.original = error.message;
      throw err;
    }
  }

  _normalizarVideo(item, descMood = '') {
    const videoId = typeof item.id === 'object' ? item.id.videoId : item.id;
    const snippet = item.snippet || {};
    const tituloCrudo = snippet.title || 'Canción recomendada';

    // Intentamos separar "Artista - Título" si viene en el formato estándar de YouTube
    let artista = snippet.channelTitle?.replace(/ - Topic$/i, '') || 'Artista YouTube';
    let titulo = tituloCrudo;

    if (tituloCrudo.includes(' - ')) {
      const partes = tituloCrudo.split(' - ');
      artista = partes[0].trim();
      titulo = partes.slice(1).join(' - ').replace(/\(Official.*?\)|\[Official.*?\]/gi, '').trim();
    }

    const portadaUrl =
      snippet.thumbnails?.high?.url ||
      snippet.thumbnails?.medium?.url ||
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    return {
      trackId: videoId,
      titulo,
      artista,
      album: 'YouTube Music',
      portadaUrl,
      uri: `https://www.youtube.com/watch?v=${videoId}`,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
      descMood,
      provOrig: 'YouTube'
    };
  }

  async buscarPorEtiquetas(etiquetas = ['indie'], limit = 15) {
    // Construimos una consulta musical limpia (ej. "melancholy indie 90s official audio")
    const query = `${etiquetas.slice(0, 3).join(' ')} song audio`;

    const data = await this._fetchYouTube('search', {
      part: 'snippet',
      type: 'video',
      videoCategoryId: '10', // Categoría 10 = Música en YouTube
      maxResults: String(limit),
      q: query
    });

    const items = data?.items || [];
    return items.map((item) => this._normalizarVideo(item));
  }

  async obtenerSimilares(trackId, limite = 10) {
    // Primero obtenemos el título y canal de la canción semilla (RN107)
    const infoSeed = await this._fetchYouTube('videos', {
      part: 'snippet',
      id: trackId
    });

    const seedItem = infoSeed?.items?.[0];
    if (!seedItem) {
      return [];
    }

    const seedNormalizada = this._normalizarVideo(seedItem);
    const querySimilares = `${seedNormalizada.artista} ${seedNormalizada.titulo} similar songs mix`;

    const data = await this._fetchYouTube('search', {
      part: 'snippet',
      type: 'video',
      videoCategoryId: '10',
      maxResults: String(limite + 2),
      q: querySimilares
    });

    // Excluimos la misma canción semilla para no repetirla en la playlist
    const items = (data?.items || []).filter((it) => it.id?.videoId !== trackId);
    return items.slice(0, limite).map((item) => this._normalizarVideo(item, 'Selección afín a tu canción semilla'));
  }
}