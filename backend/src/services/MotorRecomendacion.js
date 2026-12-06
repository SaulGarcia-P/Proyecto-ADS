// Tabla única de conversión de respuestas a etiquetas semilla (RN109)
const MAPA_QUIZ_A_TAGS = {
  textura: {
    a: { tag: 'indie', mood: 'Un viaje cálido y orgánico para desconectar' },
    b: { tag: 'synthpop', mood: 'Brillo electrónico con atmósfera envolvente' },
    c: { tag: 'alternative rock', mood: 'Energía cruda con guitarras al frente' },
    d: { tag: 'electronic', mood: 'Producción pulida y ritmos contemporáneos' }
  },
  epoca: {
    a: '60s',
    b: '70s',
    c: '80s',
    d: '90s',
    e: '00s',
    f: '2010s',
    g: 'indie pop'
  },
  valor: {
    a: 'punk',
    b: 'jazz',
    c: 'dance',
    d: 'melancholy',
    e: 'experimental'
  },
  rechazo: {
    a: ['pop', 'top 40'],
    b: ['metal', 'hardcore'],
    c: ['oldies', '50s'],
    d: ['edm', 'techno'],
    e: ['reggaeton', 'latin pop']
  }
};

export class MotorRecomendacion {
  constructor(clienteApi) {
    this.clienteApi = clienteApi;
  }

  construirPerfil(respuestas) {
    const tex = MAPA_QUIZ_A_TAGS.textura[respuestas.resp_textura] || MAPA_QUIZ_A_TAGS.textura.a;
    const epocaTag = MAPA_QUIZ_A_TAGS.epoca[respuestas.resp_epoca] || 'indie';
    const valorTag = MAPA_QUIZ_A_TAGS.valor[respuestas.resp_valor] || 'indie';
    const excluidos = MAPA_QUIZ_A_TAGS.rechazo[respuestas.resp_rechazo] || [];

    // Factor de novedad según pregunta 4 (a = más mainstream, e = más underground)
    const novedadMap = { a: 0.2, b: 0.4, c: 0.5, d: 0.7, e: 0.9 };
    const factorNovedad = novedadMap[respuestas.resp_descubrimiento] ?? 0.6;

    return {
      etiquetas: [valorTag, tex.tag, epocaTag],
      excluidos,
      factorNovedad,
      fraseMood: tex.mood
    };
  }

  async recomendar(respuestas) {
    const perfil = this.construirPerfil(respuestas);
    let candidatas = await this.clienteApi.buscarPorEtiquetas(perfil.etiquetas, 30);

    // Fallback si la etiqueta específica devolvió pocas opciones
    if (candidatas.length === 0) {
      candidatas = await this.clienteApi.buscarPorEtiquetas([perfil.etiquetas[1]], 30);
    }

    // Filtrar rechazos (Pregunta 5)
    const filtradas = candidatas.filter((c) => {
      const texto = `${c.titulo} ${c.artista}`.toLowerCase();
      return !perfil.excluidos.some((ex) => texto.includes(ex));
    });

    const pool = filtradas.length > 0 ? filtradas : candidatas;
    if (pool.length === 0) {
      throw new Error('No se encontraron canciones para ese perfil.');
    }

    // Selección ponderada por factorNovedad (evita siempre la #1 ultra comercial)
    const inicio = Math.floor(pool.length * (perfil.factorNovedad * 0.5));
    const subPool = pool.slice(inicio);
    const elegida = subPool[Math.floor(Math.random() * subPool.length)];

    // RN103: Exactamente una canción principal
    return {
      ...elegida,
      descMood: perfil.fraseMood
    };
  }

  async generarPlaylist(seedTrackId) {
    // RN107: Derivada de la canción principal como semilla
    const similares = await this.clienteApi.obtenerSimilares(seedTrackId, 12);

    // RN104: Mínimo 5 canciones afines
    if (similares.length < 5) {
      const err = new Error(
        'No encontramos suficientes canciones similares para armar una playlist. Te sugerimos reiniciar el quiz.'
      );
      err.code = 'INSUFICIENTES_SIMILARES';
      throw err;
    }

    return {
      playlistId: crypto.randomUUID(),
      tipo: 'DERIVADA',
      semillaTrackId: seedTrackId,
      canciones: similares.slice(0, 10),
      totalPistas: Math.min(similares.length, 10),
      fechaCreacion: new Date().toISOString()
    };
  }
}