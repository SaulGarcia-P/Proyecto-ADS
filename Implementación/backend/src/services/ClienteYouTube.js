export class ClienteYouTube {
  constructor() {
    this.apiKey = process.env.YOUTUBE_API_KEY;
    this.baseUrl = 'https://www.googleapis.com/youtube/v3';
  }

  async buscarCanciones(query, { mood = 'Tranquila', genres = [], year = 2020, limit = 8 } = {}) {
    if (!this.apiKey) {
      throw new Error('Falta YOUTUBE_API_KEY en el archivo .env del backend.');
    }

    // 1. Búsqueda excluyendo palabras típicas de playlists, mixes y álbumes completos
    const cleanQuery = `${query} song -playlist -mix -"full album" -compilation -megamix -hour -hours`;

    const searchUrl = new URL(`${this.baseUrl}/search`);
    searchUrl.searchParams.set('part', 'snippet');
    searchUrl.searchParams.set('q', cleanQuery);
    searchUrl.searchParams.set('type', 'video');
    searchUrl.searchParams.set('videoCategoryId', '10'); // Categoría Música
    searchUrl.searchParams.set('videoEmbeddable', 'true');
    searchUrl.searchParams.set('maxResults', '20');
    searchUrl.searchParams.set('key', this.apiKey);

    const res = await fetch(searchUrl.toString());
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(`Error YouTube API (${res.status}): ${errData.error?.message || res.statusText}`);
    }

    const data = await res.json();
    const items = data.items || [];
    if (items.length === 0) return [];

    // 2. Filtro rápido por palabras prohibidas en título
    const palabrasProhibidas = /\b(playlist|mix|megamix|full album|álbum completo|compilation|recopilación|1 hour|2 hours|3 hours|live stream|en vivo)\b/i;
    const candidatos = items.filter((item) => {
      const title = item.snippet?.title || '';
      return !palabrasProhibidas.test(title);
    });

    const pool = candidatos.length > 0 ? candidatos : items;

    // 3. Validar duración real en una sola llamada por lote (entre 60s y 480s = 1 a 8 min)
    const ids = pool.map((i) => i.id.videoId).filter(Boolean).join(',');
    const duracionesMap = await this._obtenerDuraciones(ids);

    const cancionesFiltradas = pool
      .map((item) => {
        const videoId = item.id.videoId;
        const duracionSeg = duracionesMap.get(videoId) ?? 210;
        return { item, videoId, duracionSeg };
      })
      .filter(({ duracionSeg }) => duracionSeg >= 60 && duracionSeg <= 480);

    const finales = (cancionesFiltradas.length > 0 ? cancionesFiltradas : pool.map((item) => ({
      item,
      videoId: item.id.videoId,
      duracionSeg: 210,
    }))).slice(0, limit);

    return finales.map(({ item, videoId, duracionSeg }) => {
      const snippet = item.snippet;
      const { titulo, artista } = this._limpiarTitulo(snippet.title, snippet.channelTitle);

      return {
        trackId: `yt-${videoId}`,
        titulo,
        artista,
        album: 'YouTube Music',
        genres: genres.length > 0 ? genres : ['indie-pop'],
        year,
        energia: 0.6,
        valencia: 0.5,
        popularidad: 0.75,
        mood,
        duracionSeg,
        provOrig: 'YouTube',
        descMood: `Recomendación ${mood.toLowerCase()} encontrada en vivo para tu perfil musical.`,
        portadaUrl:
          snippet.thumbnails?.high?.url ||
          snippet.thumbnails?.medium?.url ||
          snippet.thumbnails?.default?.url ||
          '',
        uri: `youtube:video:${videoId}`,
        embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1`,
        externalUrl: `https://www.youtube.com/watch?v=${videoId}`,
      };
    });
  }

  async _obtenerDuraciones(idsCsv) {
    const map = new Map();
    if (!idsCsv) return map;

    try {
      const url = new URL(`${this.baseUrl}/videos`);
      url.searchParams.set('part', 'contentDetails');
      url.searchParams.set('id', idsCsv);
      url.searchParams.set('key', this.apiKey);

      const res = await fetch(url.toString());
      if (!res.ok) return map;

      const data = await res.json();
      for (const v of data.items || []) {
        map.set(v.id, this._iso8601ASegundos(v.contentDetails?.duration));
      }
    } catch {
      // Si falla la consulta de duración, se usa fallback de 210s
    }
    return map;
  }

  _iso8601ASegundos(iso) {
    if (!iso) return 210;
    const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 210;
    const horas = parseInt(match[1] || '0', 10);
    const minutos = parseInt(match[2] || '0', 10);
    const segundos = parseInt(match[3] || '0', 10);
    return horas * 3600 + minutos * 60 + segundos;
  }

  _limpiarTitulo(rawTitle, channelTitle) {
    const clean = rawTitle
      .replace(/"/g, '"')
      .replace(/'/g, "'")
      .replace(/&/g, '&')
      .replace(/\(Official.*?\)|\[Official.*?\]|\(Audio\)|\[Audio\]|\(Lyrics\)|\[Lyrics\]|\(HD\)/gi, '')
      .trim();

    if (clean.includes(' - ')) {
      const [artista, ...resto] = clean.split(' - ');
      return {
        artista: artista.trim(),
        titulo: resto.join(' - ').trim(),
      };
    }

    return {
      artista: channelTitle.replace(/ - Topic$/i, '').trim(),
      titulo: clean,
    };
  }
}