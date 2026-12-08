export class MotorRecomendacion {
  constructor(clienteMusica) {
    this.clienteMusica = clienteMusica;
  }

  construirPerfil(respuestas = {}, perfilSemillaFrontend = null) {
    // Normalizamos códigos aceptando tanto Resp_tex como resp_textura
    const tex = (respuestas.Resp_tex || respuestas.resp_textura || 'A').toUpperCase();
    const ep = (respuestas.Resp_ep || respuestas.resp_epoca || 'E').toUpperCase();
    const val = (respuestas.Resp_val || respuestas.resp_valor || 'D').toUpperCase();
    const desc = (respuestas.Resp_desc || respuestas.resp_descubrimiento || 'A').toUpperCase();
    const rec = (respuestas.Resp_rec || respuestas.resp_rechazo || 'E').toUpperCase();

    const mapaTextura = {
      A: { query: 'acoustic indie folk vinyl warm', genres: ['indie-folk', 'soul'] },
      B: { query: 'synthwave dream pop electronic', genres: ['synth-pop', 'dream-pop'] },
      C: { query: 'alternative rock post punk grunge', genres: ['alt-rock', 'post-punk'] },
      D: { query: 'alt rnb neo soul modern production', genres: ['alt-rnb', 'neo-soul'] },
    };

    const mapaEpoca = {
      A: { decada: '1960s', year: 1967 },
      B: { decada: '1970s', year: 1975 },
      C: { decada: '1980s', year: 1985 },
      D: { decada: '1990s', year: 1995 },
      E: { decada: '2000s', year: 2007 },
      F: { decada: '2010s', year: 2016 },
      G: { decada: '2020s', year: 2022 },
    };

    const mapaValor = {
      A: { mood: 'Rebelde', keyword: 'energetic rebel' },
      B: { mood: 'Sofisticada', keyword: 'sophisticated chill' },
      C: { mood: 'Festiva', keyword: 'upbeat dance groove' },
      D: { mood: 'Melancólica', keyword: 'melancholic atmospheric' },
      E: { mood: 'Visionaria', keyword: 'experimental futuristic' },
    };

    const mapaDescubrimiento = {
      A: 'popular hits',
      B: 'indie favorites',
      C: 'classic tracks',
      D: 'cinematic soundtrack',
      E: 'underground hidden gem',
    };

    const mapaRechazo = {
      A: '-mainstream -pop',
      B: '-metal -hardcore',
      C: '-oldies',
      D: '-edm -techno',
      E: '-reggaeton',
    };

    const t = mapaTextura[tex] || mapaTextura.A;
    const e = mapaEpoca[ep] || mapaEpoca.E;
    const v = mapaValor[val] || mapaValor.D;
    const d = mapaDescubrimiento[desc] || mapaDescubrimiento.A;
    const r = mapaRechazo[rec] || '';

    const moodLabel = perfilSemillaFrontend?.moodLabel || v.mood;
    const genres = perfilSemillaFrontend?.seedGen?.length ? perfilSemillaFrontend.seedGen : t.genres;
    const query = `${genres.slice(0, 2).join(' ')} ${v.keyword} ${e.decada} ${d} ${r}`.trim();

    return {
      query,
      moodLabel,
      genres,
      year: e.year,
    };
  }

  async generarRecomendacion({ respuestas, perfilSemilla, historialReciente = [] }) {
    const perfil = this.construirPerfil(respuestas, perfilSemilla);
    const resultados = await this.clienteMusica.buscarCanciones(perfil.query, {
      mood: perfil.moodLabel,
      genres: perfil.genres,
      year: perfil.year,
      limit: 10,
    });

    if (!resultados || resultados.length === 0) {
      throw new Error('No se encontraron canciones para esa combinación.');
    }

    const excluir = new Set(historialReciente.map((h) => h.trackId));
    const principal = resultados.find((c) => !excluir.has(c.trackId)) || resultados[0];
    const playlistPreview = resultados.filter((c) => c.trackId !== principal.trackId).slice(0, 5);

    return {
      cancion: principal,
      playlistPreview,
      moodLabel: perfil.moodLabel,
    };
  }

  async expandirDesdeSemilla(semillaTrack) {
    const query = `${semillaTrack.artista} ${semillaTrack.genres?.[0] || ''} similar songs`.trim();
    const resultados = await this.clienteMusica.buscarCanciones(query, {
      mood: semillaTrack.mood || 'Tranquila',
      genres: semillaTrack.genres || ['indie-pop'],
      year: semillaTrack.year || 2020,
      limit: 9,
    });

    const canciones = resultados.filter((c) => c.trackId !== semillaTrack.trackId).slice(0, 8);

    return {
      playlistId: `pl-${Date.now()}`,
      tipo: 'DERIVADA',
      semillaTrackId: semillaTrack.trackId,
      semillaTitulo: `${semillaTrack.titulo} — ${semillaTrack.artista}`,
      canciones,
      totalPistas: canciones.length,
      fechaCreacion: new Date().toISOString(),
    };
  }
}