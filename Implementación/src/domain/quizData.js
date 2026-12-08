/**
 * Catálogo oficial de preguntas del cuestionario (RF-01, RN102, RN109).
 * Alineado con el Diccionario de Datos: Resp_tex, Resp_ep, Resp_val, Resp_desc, Resp_rec.
 */
export const QUIZ_PREGUNTAS = [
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
];
