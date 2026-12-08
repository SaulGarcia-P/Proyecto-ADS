/**
 * Tabla única de conversión de respuestas del quiz a etiquetas semilla y PerfilMusical (RN109).
 */

const TEXTURA_MAP = {
  A: { genres: ['indie-folk', 'classic-rock', 'soul'], energia: 0.45, tag: 'Analógica y cálida' },
  B: { genres: ['synth-pop', 'dream-pop', 'new-wave'], energia: 0.68, tag: 'Sintética y brillante' },
  C: { genres: ['post-punk', 'alt-rock', 'grunge'], energia: 0.86, tag: 'Distorsionada y cruda' },
  D: { genres: ['alt-rnb', 'electro-pop', 'hip-hop'], energia: 0.64, tag: 'Pulida y digital' },
};

const EPOCA_MAP = {
  A: { eraRange: '1960-1969', genres: ['psychedelic-rock', 'folk-rock'], tag: '60s' },
  B: { eraRange: '1970-1979', genres: ['prog-rock', 'disco', 'classic-rock'], tag: '70s' },
  C: { eraRange: '1980-1989', genres: ['synth-pop', 'new-wave'], tag: '80s' },
  D: { eraRange: '1990-1999', genres: ['grunge', 'shoegaze', 'trip-hop'], tag: '90s' },
  E: { eraRange: '2000-2009', genres: ['indie-rock', 'electronic'], tag: '00s' },
  F: { eraRange: '2010-2019', genres: ['dream-pop', 'indie-pop'], tag: '10s' },
  G: { eraRange: '2020-2029', genres: ['neo-soul', 'alt-rnb', 'hyperpop'], tag: '20s' },
};

const VALOR_MAP = {
  A: { valencia: 0.48, energiaDelta: 0.2, mood: 'Rebelde', tag: 'Energía rebelde' },
  B: { valencia: 0.52, energiaDelta: -0.1, mood: 'Sofisticado', tag: 'Elegancia sonora' },
  C: { valencia: 0.9, energiaDelta: 0.22, mood: 'Festivo', tag: 'Ritmo y baile' },
  D: { valencia: 0.18, energiaDelta: -0.22, mood: 'Tranquilo', tag: 'Introspección' },
  E: { valencia: 0.56, energiaDelta: 0.08, mood: 'Visionario', tag: 'Vanguardia' },
};

const DESCUBRIMIENTO_MAP = {
  A: { novelFact: 0.42, tag: 'Algoritmo curioso' },
  B: { novelFact: 0.55, tag: 'Afinidad social' },
  C: { novelFact: 0.35, tag: 'Clásicos curados' },
  D: { novelFact: 0.68, tag: 'Atmósfera cinematográfica' },
  E: { novelFact: 0.88, tag: 'Exploración profunda' },
};

const RECHAZO_MAP = {
  A: { exclude: ['mainstream-pop', 'radio-pop'], tag: 'Sin pop comercial' },
  B: { exclude: ['metal', 'hardcore', 'noise'], tag: 'Sin ruido extremo' },
  C: { exclude: ['vintage-oldies', 'swing'], tag: 'Sin sonido añejo' },
  D: { exclude: ['edm', 'techno'], tag: 'Con instrumentación orgánica' },
  E: { exclude: ['reggaeton', 'urbano-mainstream'], tag: 'Sin fiesta urbana' },
};

const clamp = (value, min, max) => Number(Math.min(max, Math.max(min, value)).toFixed(2));

/**
 * Convierte el mapa de respuestas del quiz (1..5 -> letra) en un PerfilMusical inmutable.
 */
export function construirPerfilDesdeRespuestas(respuestas) {
  const textura = TEXTURA_MAP[respuestas[1]] ?? TEXTURA_MAP.B;
  const epoca = EPOCA_MAP[respuestas[2]] ?? EPOCA_MAP.F;
  const valor = VALOR_MAP[respuestas[3]] ?? VALOR_MAP.D;
  const descubrimiento = DESCUBRIMIENTO_MAP[respuestas[4]] ?? DESCUBRIMIENTO_MAP.D;
  const rechazo = RECHAZO_MAP[respuestas[5]] ?? RECHAZO_MAP.B;

  const seedGen = Array.from(new Set([...textura.genres.slice(0, 2), epoca.genres[0]])).slice(0, 3);
  const targNrg = clamp(textura.energia + valor.energiaDelta, 0.08, 0.96);
  const targVal = clamp(valor.valencia, 0.1, 0.95);

  const etiquetas = [
    { categoria: 'género', valor: textura.tag },
    { categoria: 'época', valor: epoca.tag },
    { categoria: 'mood', valor: valor.mood },
    { categoria: 'novedad', valor: descubrimiento.tag },
    { categoria: 'filtro', valor: rechazo.tag },
  ];

  return {
    etiquetas,
    seedGen,
    targNrg,
    targVal,
    eraRange: epoca.eraRange,
    excTags: rechazo.exclude,
    novelFact: descubrimiento.novelFact,
    moodLabel: valor.mood,
  };
}
