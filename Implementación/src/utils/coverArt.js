/**
 * Generador de portadas SVG artísticas sin dependencias externas y utilidades de formato.
 */

export function crearPortadaSvg({ c1, c2, c3, accent, title, style = 'clouds' }) {
  const safeTitle = String(title || 'FindMus')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  let motif = '';
  if (style === 'clouds') {
    motif = `
      <ellipse cx="140" cy="70" rx="130" ry="58" fill="${c3}" opacity="0.55"/>
      <ellipse cx="60" cy="115" rx="110" ry="48" fill="${accent}" opacity="0.42"/>
      <ellipse cx="215" cy="135" rx="95" ry="42" fill="${c2}" opacity="0.5"/>
      <path d="M222 140 L222 250 M222 145 L245 145" stroke="#120926" stroke-width="5" stroke-linecap="round"/>
      <circle cx="245" cy="145" r="7" fill="${accent}" opacity="0.9"/>
      <path d="M0 198 Q70 175 130 205 T260 190 L260 260 L0 260 Z" fill="#090514" opacity="0.88"/>
    `;
  } else if (style === 'grid') {
    motif = `
      <circle cx="130" cy="105" r="64" fill="url(#glow)" opacity="0.9"/>
      <path d="M0 165 L260 165 M0 190 L260 190 M0 220 L260 220 M40 165 L0 260 M95 165 L60 260 M165 165 L200 260 M220 165 L260 260" stroke="${accent}" stroke-width="1.6" opacity="0.65"/>
    `;
  } else if (style === 'vinyl') {
    motif = `
      <circle cx="130" cy="130" r="88" fill="#0d081d" stroke="${accent}" stroke-width="2" opacity="0.92"/>
      <circle cx="130" cy="130" r="62" fill="none" stroke="${c3}" stroke-width="1" opacity="0.45"/>
      <circle cx="130" cy="130" r="42" fill="none" stroke="${c3}" stroke-width="1" opacity="0.35"/>
      <circle cx="130" cy="130" r="24" fill="${accent}"/>
      <circle cx="130" cy="130" r="6" fill="#0d081d"/>
    `;
  } else {
    motif = `
      <circle cx="190" cy="65" r="48" fill="${accent}" opacity="0.45"/>
      <circle cx="72" cy="185" r="64" fill="${c3}" opacity="0.38"/>
      <path d="M0 135 Q65 90 130 135 T260 120" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.5"/>
      <path d="M0 155 Q70 110 140 155 T260 145" fill="none" stroke="${accent}" stroke-width="2" opacity="0.75"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="55%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="#0b0618"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
      </defs>
      <rect width="260" height="260" fill="url(#bg)"/>
      <circle cx="130" cy="120" r="115" fill="url(#glow)" opacity="0.4"/>
      ${motif}
      <circle cx="48" cy="48" r="2" fill="#fff" opacity="0.75"/>
      <circle cx="212" cy="42" r="1.5" fill="#fff" opacity="0.65"/>
      <circle cx="176" cy="84" r="2" fill="#e9d5ff" opacity="0.8"/>
      <text x="130" y="240" text-anchor="middle" fill="#f5f3ff" font-family="sans-serif" font-size="13" font-weight="600" opacity="0.82">${safeTitle}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function formatearDuracion(totalSegundos = 0) {
  const segs = Math.max(0, Math.floor(totalSegundos));
  const min = Math.floor(segs / 60);
  const rem = segs % 60;
  return `${min}:${rem.toString().padStart(2, '0')}`;
}
