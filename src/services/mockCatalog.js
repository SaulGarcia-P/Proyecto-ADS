import { crearPortadaSvg } from '../utils/coverArt.js';

/**
 * Catálogo musical de respaldo y motor simplificado de afinidad + novedad (RF-02, RF-03, RN103, RN104, RN107).
 * Mantiene la atribución completa de derechos (RFX-01).
 */
const RAW_CATALOG = [
  {
    trackId: 'fm-dusk-themarias',
    titulo: 'Dusk',
    artista: 'The Marías',
    album: 'Superclean, Vol. II (Remixes)',
    genres: ['dream-pop', 'indie-pop', 'alt-rnb'],
    year: 2018,
    energia: 0.38,
    valencia: 0.28,
    popularidad: 0.58,
    mood: 'Tranquila',
    duracionSeg: 195,
    provOrig: 'Spotify',
    descMood: 'Una canción perfecta para relajarte, soñar un poco y simplemente disfrutar el momento.',
    palette: { c1: '#3b1d6e', c2: '#7e3af2', c3: '#c084fc', accent: '#f472b6', style: 'clouds' },
  },
  {
    trackId: 'fm-less-tameimpala',
    titulo: 'The Less I Know The Better',
    artista: 'Tame Impala',
    album: 'Currents',
    genres: ['psychedelic-rock', 'synth-pop', 'indie-pop'],
    year: 2015,
    energia: 0.74,
    valencia: 0.76,
    popularidad: 0.9,
    mood: 'Festiva',
    duracionSeg: 216,
    provOrig: 'Spotify',
    descMood: 'Bajo hipnótico y sintetizadores vibrantes ideales para dejarte llevar por el groove.',
    palette: { c1: '#4c1d95', c2: '#db2777', c3: '#f59e0b', accent: '#a855f7', style: 'waves' },
  },
  {
    trackId: 'fm-spacesong-beachhouse',
    titulo: 'Space Song',
    artista: 'Beach House',
    album: 'Depression Cherry',
    genres: ['dream-pop', 'shoegaze', 'indie-pop'],
    year: 2015,
    energia: 0.34,
    valencia: 0.22,
    popularidad: 0.82,
    mood: 'Melancólica',
    duracionSeg: 320,
    provOrig: 'Spotify',
    descMood: 'Capas etéreas de teclado y una cadencia nocturna pensada para la introspección.',
    palette: { c1: '#1e1b4b', c2: '#312e81', c3: '#818cf8', accent: '#c084fc', style: 'waves' },
  },
  {
    trackId: 'fm-electricfeel-mgmt',
    titulo: 'Electric Feel',
    artista: 'MGMT',
    album: 'Oracular Spectacular',
    genres: ['synth-pop', 'indie-rock', 'electronic'],
    year: 2007,
    energia: 0.8,
    valencia: 0.84,
    popularidad: 0.85,
    mood: 'Festiva',
    duracionSeg: 229,
    provOrig: 'Spotify',
    descMood: 'Pulso eléctrico y psicodelia luminosa para encender cualquier momento.',
    palette: { c1: '#311042', c2: '#9333ea', c3: '#22d3ee', accent: '#f43f5e', style: 'grid' },
  },
  {
    trackId: 'fm-nothings-cas',
    titulo: "Nothing's Gonna Hurt You Baby",
    artista: 'Cigarettes After Sex',
    album: 'I.',
    genres: ['dream-pop', 'shoegaze', 'alt-rnb'],
    year: 2012,
    energia: 0.22,
    valencia: 0.2,
    popularidad: 0.78,
    mood: 'Tranquila',
    duracionSeg: 286,
    provOrig: 'Last.fm',
    descMood: 'Guitarras reverberadas y atmósfera minimalista para desconectarte del ruido.',
    palette: { c1: '#09090b', c2: '#27272a', c3: '#71717a', accent: '#a855f7', style: 'clouds' },
  },
  {
    trackId: 'fm-cherrywine-hozier',
    titulo: 'Cherry Wine',
    artista: 'Hozier',
    album: 'Hozier',
    genres: ['indie-folk', 'soul', 'folk-rock'],
    year: 2014,
    energia: 0.28,
    valencia: 0.24,
    popularidad: 0.74,
    mood: 'Melancólica',
    duracionSeg: 240,
    provOrig: 'Spotify',
    descMood: 'Guitarra acústica orgánica y calidez cruda grabada con intimidad de vinilo.',
    palette: { c1: '#451a03', c2: '#78350f', c3: '#d97706', accent: '#c084fc', style: 'vinyl' },
  },
  {
    trackId: 'fm-midnightcity-m83',
    titulo: 'Midnight City',
    artista: 'M83',
    album: "Hurry Up, We're Dreaming",
    genres: ['synth-pop', 'electronic', 'new-wave'],
    year: 2011,
    energia: 0.85,
    valencia: 0.7,
    popularidad: 0.84,
    mood: 'Visionaria',
    duracionSeg: 243,
    provOrig: 'Spotify',
    descMood: 'Sintetizadores cinematográficos y un saxofón nocturno que expanden el horizonte urbano.',
    palette: { c1: '#1e1b4b', c2: '#6d28d9', c3: '#ec4899', accent: '#38bdf8', style: 'grid' },
  },
  {
    trackId: 'fm-nightcall-kavinsky',
    titulo: 'Nightcall',
    artista: 'Kavinsky',
    album: 'OutRun',
    genres: ['synth-pop', 'electronic', 'new-wave'],
    year: 2010,
    energia: 0.66,
    valencia: 0.42,
    popularidad: 0.72,
    mood: 'Visionaria',
    duracionSeg: 258,
    provOrig: 'Last.fm',
    descMood: 'Synthwave analógico con aura de banda sonora nocturna.',
    palette: { c1: '#1a0b2e', c2: '#7f1d1d', c3: '#f43f5e', accent: '#a855f7', style: 'grid' },
  },
  {
    trackId: 'fm-disordered-joydivision',
    titulo: 'Disorder',
    artista: 'Joy Division',
    album: 'Unknown Pleasures',
    genres: ['post-punk', 'alt-rock', 'new-wave'],
    year: 1979,
    energia: 0.84,
    valencia: 0.38,
    popularidad: 0.63,
    mood: 'Rebelde',
    duracionSeg: 209,
    provOrig: 'Last.fm',
    descMood: 'Bajo nervioso, batería incisiva y electricidad cruda que marcó el post-punk.',
    palette: { c1: '#09090b', c2: '#1f1235', c3: '#a855f7', accent: '#e9d5ff', style: 'waves' },
  },
  {
    trackId: 'fm-sevennation-whitestripes',
    titulo: 'Ball and Biscuit',
    artista: 'The White Stripes',
    album: 'Elephant',
    genres: ['alt-rock', 'grunge', 'classic-rock'],
    year: 2003,
    energia: 0.88,
    valencia: 0.5,
    popularidad: 0.52,
    mood: 'Rebelde',
    duracionSeg: 439,
    provOrig: 'Spotify',
    descMood: 'Riffs distorsionados y blues eléctrico directo desde el amplificador.',
    palette: { c1: '#450a0a', c2: '#991b1b', c3: '#f87171', accent: '#ffffff', style: 'vinyl' },
  },
  {
    trackId: 'fm-chamber-macdemarco',
    titulo: 'Chamber of Reflection',
    artista: 'Mac DeMarco',
    album: 'Salad Days',
    genres: ['indie-pop', 'dream-pop', 'indie-folk'],
    year: 2014,
    energia: 0.42,
    valencia: 0.34,
    popularidad: 0.77,
    mood: 'Tranquila',
    duracionSeg: 231,
    provOrig: 'Spotify',
    descMood: 'Sintetizador vintage desafinado con textura cálida de cinta magnética.',
    palette: { c1: '#1e1b4b', c2: '#4338ca', c3: '#a855f7', accent: '#fbbf24', style: 'clouds' },
  },
  {
    trackId: 'fm-enjoythesilence-depeche',
    titulo: 'Enjoy the Silence',
    artista: 'Depeche Mode',
    album: 'Violator',
    genres: ['synth-pop', 'new-wave', 'electronic'],
    year: 1990,
    energia: 0.72,
    valencia: 0.54,
    popularidad: 0.86,
    mood: 'Sofisticada',
    duracionSeg: 256,
    provOrig: 'Spotify',
    descMood: 'Elegancia oscura de los 90 entre beats sintéticos y guitarra melódica.',
    palette: { c1: '#0f172a', c2: '#581c87', c3: '#e11d48', accent: '#c084fc', style: 'vinyl' },
  },
  {
    trackId: 'fm-everything-radiohead',
    titulo: 'Everything In Its Right Place',
    artista: 'Radiohead',
    album: 'Kid A',
    genres: ['electronic', 'alt-rock', 'indie-rock'],
    year: 2000,
    energia: 0.52,
    valencia: 0.3,
    popularidad: 0.71,
    mood: 'Visionaria',
    duracionSeg: 251,
    provOrig: 'Spotify',
    descMood: 'Vanguardia rítmica y sintetizadores cálidos que redefinieron la música alternativa.',
    palette: { c1: '#0c0a09', c2: '#3b0764', c3: '#38bdf8', accent: '#c084fc', style: 'grid' },
  },
  {
    trackId: 'fm-dreams-fleetwood',
    titulo: 'Dreams',
    artista: 'Fleetwood Mac',
    album: 'Rumours',
    genres: ['classic-rock', 'folk-rock', 'soul'],
    year: 1977,
    energia: 0.49,
    valencia: 0.58,
    popularidad: 0.89,
    mood: 'Sofisticada',
    duracionSeg: 257,
    provOrig: 'Spotify',
    descMood: 'Textura analógica dorada de los 70 con armonías suaves y pulso hipnótico.',
    palette: { c1: '#2e1065', c2: '#7c3aed', c3: '#fde68a', accent: '#c084fc', style: 'vinyl' },
  },
  {
    trackId: 'fm-whiteroom-cream',
    titulo: 'White Room',
    artista: 'Cream',
    album: 'Wheels of Fire',
    genres: ['psychedelic-rock', 'classic-rock', 'folk-rock'],
    year: 1968,
    energia: 0.68,
    valencia: 0.46,
    popularidad: 0.64,
    mood: 'Rebelde',
    duracionSeg: 298,
    provOrig: 'Last.fm',
    descMood: 'Psicodelia sesentera con wah-wah y potencia analógica inconfundible.',
    palette: { c1: '#1e1b4b', c2: '#6b21a8', c3: '#f59e0b', accent: '#f472b6', style: 'vinyl' },
  },
  {
    trackId: 'fm-teardrop-massiveattack',
    titulo: 'Teardrop',
    artista: 'Massive Attack',
    album: 'Mezzanine',
    genres: ['trip-hop', 'electronic', 'alt-rnb'],
    year: 1998,
    energia: 0.46,
    valencia: 0.29,
    popularidad: 0.74,
    mood: 'Sofisticada',
    duracionSeg: 329,
    provOrig: 'Spotify',
    descMood: 'Clave de trip-hop noventero con pulso cardíaco y textura aterciopelada.',
    palette: { c1: '#090514', c2: '#311042', c3: '#6366f1', accent: '#a855f7', style: 'clouds' },
  },
  {
    trackId: 'fm-hyperballad-bjork',
    titulo: 'Hyperballad',
    artista: 'Björk',
    album: 'Post',
    genres: ['electronic', 'trip-hop', 'synth-pop'],
    year: 1995,
    energia: 0.61,
    valencia: 0.48,
    popularidad: 0.56,
    mood: 'Visionaria',
    duracionSeg: 321,
    provOrig: 'Last.fm',
    descMood: 'Arquitectura electrónica orgánica con cuerdas y beat experimental.',
    palette: { c1: '#172554', c2: '#7e22ce', c3: '#2dd4bf', accent: '#f472b6', style: 'waves' },
  },
  {
    trackId: 'fm-pinkwhite-frankocean',
    titulo: 'Pink + White',
    artista: 'Frank Ocean',
    album: 'Blonde',
    genres: ['alt-rnb', 'neo-soul', 'soul'],
    year: 2016,
    energia: 0.54,
    valencia: 0.62,
    popularidad: 0.87,
    mood: 'Sofisticada',
    duracionSeg: 184,
    provOrig: 'Spotify',
    descMood: 'Neo-soul luminoso con arreglos suaves y producción refinada.',
    palette: { c1: '#4a044e', c2: '#9333ea', c3: '#f9a8d4', accent: '#fde047', style: 'clouds' },
  },
  {
    trackId: 'fm-cuffit-kaliuchis',
    titulo: 'Telepatía',
    artista: 'Kali Uchis',
    album: 'Sin Miedo (del Amor y Otros Demonios)',
    genres: ['alt-rnb', 'neo-soul', 'dream-pop'],
    year: 2020,
    energia: 0.6,
    valencia: 0.68,
    popularidad: 0.84,
    mood: 'Tranquila',
    duracionSeg: 160,
    provOrig: 'Spotify',
    descMood: 'R&B etéreo contemporáneo con cadencia suave y envolvente.',
    palette: { c1: '#3b0764', c2: '#a21caf', c3: '#e879f9', accent: '#c084fc', style: 'clouds' },
  },
  {
    trackId: 'fm-smellslike-nirvana',
    titulo: 'Come As You Are',
    artista: 'Nirvana',
    album: 'Nevermind',
    genres: ['grunge', 'alt-rock', 'post-punk'],
    year: 1991,
    energia: 0.78,
    valencia: 0.44,
    popularidad: 0.86,
    mood: 'Rebelde',
    duracionSeg: 219,
    provOrig: 'Spotify',
    descMood: 'Guitarra con chorus acuático y energía grunge noventera.',
    palette: { c1: '#082f49', c2: '#1d4ed8', c3: '#38bdf8', accent: '#a855f7', style: 'waves' },
  },
  {
    trackId: 'fm-alright-kendrick',
    titulo: 'DNA.',
    artista: 'Kendrick Lamar',
    album: 'DAMN.',
    genres: ['hip-hop', 'neo-soul', 'alt-rnb'],
    year: 2017,
    energia: 0.9,
    valencia: 0.56,
    popularidad: 0.88,
    mood: 'Rebelde',
    duracionSeg: 185,
    provOrig: 'Spotify',
    descMood: 'Producción afilada, cambio de beat explosivo y pulso contemporáneo.',
    palette: { c1: '#450a0a', c2: '#7c2d12', c3: '#ef4444', accent: '#facc15', style: 'grid' },
  },
  {
    trackId: 'fm-genesis-grimes',
    titulo: 'Genesis',
    artista: 'Grimes',
    album: 'Visions',
    genres: ['synth-pop', 'dream-pop', 'hyperpop'],
    year: 2012,
    energia: 0.69,
    valencia: 0.57,
    popularidad: 0.65,
    mood: 'Visionaria',
    duracionSeg: 255,
    provOrig: 'Last.fm',
    descMood: 'Texturas sintéticas brillantes y atmósferas futuristas de dormitorio.',
    palette: { c1: '#2e1065', c2: '#9333ea', c3: '#2dd4bf', accent: '#f472b6', style: 'grid' },
  },
  {
    trackId: 'fm-instantcrush-daft',
    titulo: 'Instant Crush',
    artista: 'Daft Punk ft. Julian Casablancas',
    album: 'Random Access Memories',
    genres: ['electronic', 'synth-pop', 'disco'],
    year: 2013,
    energia: 0.71,
    valencia: 0.51,
    popularidad: 0.82,
    mood: 'Melancólica',
    duracionSeg: 337,
    provOrig: 'Spotify',
    descMood: 'Vocoder emotivo sobre guitarras pulidas y producción analógico-digital.',
    palette: { c1: '#1c1917', c2: '#581c87', c3: '#f59e0b', accent: '#c084fc', style: 'vinyl' },
  },
  {
    trackId: 'fm-slowdive-alison',
    titulo: 'Alison',
    artista: 'Slowdive',
    album: 'Souvlaki',
    genres: ['shoegaze', 'dream-pop', 'indie-rock'],
    year: 1993,
    energia: 0.52,
    valencia: 0.32,
    popularidad: 0.55,
    mood: 'Melancólica',
    duracionSeg: 231,
    provOrig: 'Last.fm',
    descMood: 'Joya de shoegaze envolvente para descubrir más allá de los algoritmos comunes.',
    palette: { c1: '#0f172a', c2: '#4c1d95', c3: '#818cf8', accent: '#f472b6', style: 'clouds' },
  },
];

export const CATALOGO_LOCAL = RAW_CATALOG.map((item) => {
  const query = encodeURIComponent(`${item.titulo} ${item.artista}`);
  const externalUrl =
    item.provOrig === 'Last.fm'
      ? `https://www.last.fm/search?q=${query}`
      : `https://open.spotify.com/search/${query}`;

  return {
    ...item,
    portadaUrl: crearPortadaSvg({ ...item.palette, title: item.titulo }),
    uri: `findmus:track:${item.trackId}`,
    embedUrl: '',
    externalUrl,
  };
});

export function obtenerMuestraInicial() {
  const principal = CATALOGO_LOCAL[0]; // Dusk - The Marías
  const similares = generarPlaylistDesdeSemillaLocal(principal.trackId).canciones.slice(0, 5);
  return {
    cancion: principal,
    playlistPreview: similares,
    moodLabel: principal.mood,
  };
}

function calcularAfinidadPista(track, perfil) {
  const genreOverlap = track.genres.filter((g) => perfil.seedGen.includes(g)).length;
  const genreScore = Math.min(1, genreOverlap / 2);

  const [eraMin, eraMax] = (perfil.eraRange || '2000-2029').split('-').map(Number);
  const yearDist = track.year >= eraMin && track.year <= eraMax ? 0 : Math.min(Math.abs(track.year - eraMin), Math.abs(track.year - eraMax));
  const eraScore = Math.max(0, 1 - yearDist / 35);

  const energyScore = 1 - Math.abs(track.energia - perfil.targNrg);
  const valenceScore = 1 - Math.abs(track.valencia - perfil.targVal);
  const moodBonus = track.mood === perfil.moodLabel ? 0.25 : 0;
  const excludedPenalty = track.genres.some((g) => perfil.excTags.includes(g)) ? -0.6 : 0;

  return genreScore * 0.4 + eraScore * 0.22 + energyScore * 0.18 + valenceScore * 0.2 + moodBonus + excludedPenalty;
}

function calcularNovedadPista(track, perfil) {
  const inversa = 1 - track.popularidad;
  return inversa * perfil.novelFact + (1 - perfil.novelFact) * 0.5;
}

/**
 * Selecciona exactamente UNA canción principal (RN103) usando afinidad + novedad.
 */
export function recomendarCancionLocal(perfil, excluirTrackIds = []) {
  const candidatas = CATALOGO_LOCAL.filter((c) => !excluirTrackIds.includes(c.trackId));
  const pool = candidatas.length > 0 ? candidatas : CATALOGO_LOCAL;

  const puntuadas = pool.map((track) => {
    const afinidad = calcularAfinidadPista(track, perfil);
    const novedad = calcularNovedadPista(track, perfil);
    return {
      track,
      score: afinidad * 0.72 + novedad * 0.28,
    };
  });

  puntuadas.sort((a, b) => b.score - a.score);
  return {
    ...puntuadas[0].track,
    etiquetasSemilla: perfil.etiquetas,
    mood: perfil.moodLabel,
  };
}

/**
 * Genera playlist derivada tomando la canción principal como semilla (RN104, RN107).
 */
export function generarPlaylistDesdeSemillaLocal(seedTrackId, { forzarMenosDeCinco = false } = {}) {
  const semilla = CATALOGO_LOCAL.find((c) => c.trackId === seedTrackId) || CATALOGO_LOCAL[0];

  const ordenadas = CATALOGO_LOCAL.filter((c) => c.trackId !== semilla.trackId)
    .map((track) => {
      const sharedGenres = track.genres.filter((g) => semilla.genres.includes(g)).length;
      const diffNrg = Math.abs(track.energia - semilla.energia);
      const diffVal = Math.abs(track.valencia - semilla.valencia);
      const score = sharedGenres * 0.55 + (1 - diffNrg) * 0.25 + (1 - diffVal) * 0.2;
      return { track, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.track);

  const seleccionadas = forzarMenosDeCinco ? ordenadas.slice(0, 3) : ordenadas.slice(0, 8);

  return {
    playlistId: `pl-${Date.now()}`,
    tipo: 'DERIVADA',
    semillaTrackId: semilla.trackId,
    semillaTitulo: `${semilla.titulo} — ${semilla.artista}`,
    canciones: seleccionadas,
    totalPistas: seleccionadas.length,
    fechaCreacion: new Date().toISOString(),
  };
}
