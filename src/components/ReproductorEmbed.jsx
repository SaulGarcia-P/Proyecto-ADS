import React from 'react';
import { ExternalLink, Headphones, Pause, Play, Radio } from 'lucide-react';
import { formatearDuracion } from '../utils/coverArt';

/**
 * Reproductor embebido oficial de YouTube o Spotify cuando existe embedUrl,
 * o vista previa interactiva controlada como respaldo.
 */
export default function ReproductorEmbed({
  cancion,
  isPlaying,
  onTogglePlay,
  progresoSeg = 0,
}) {
  if (!cancion) return null;

  const esYouTube =
    typeof cancion.embedUrl === 'string' &&
    (cancion.embedUrl.startsWith('https://www.youtube.com/embed/') ||
      cancion.embedUrl.startsWith('https://www.youtube-nocookie.com/embed/'));

  const esSpotify =
    typeof cancion.embedUrl === 'string' &&
    cancion.embedUrl.startsWith('https://open.spotify.com/embed/');

  const tieneIframeReal = esYouTube || esSpotify;

  // Si está pausado, quitamos autoplay=1 de la URL para que el iframe no arranque solo
  const iframeSrc = tieneIframeReal
    ? isPlaying
      ? cancion.embedUrl
      : cancion.embedUrl.replace(/([?&])autoplay=1(&|$)/, (_, p1, p2) =>
          p1 === '?' && p2 ? '?' : p2 ? '&' : ''
        )
    : '';

  return (
    <div
      className="glass-panel"
      style={{
        padding: 16,
        background: 'rgba(13, 8, 28, 0.72)',
        borderColor: 'rgba(192, 132, 252, 0.24)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Radio size={16} color="#c084fc" />
          <strong style={{ fontSize: '0.86rem' }}>
            Reproductor embebido ({cancion.provOrig || 'YouTube'}) · {cancion.titulo}
          </strong>
        </div>

        {cancion.externalUrl && (
          <a
            href={cancion.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ fontSize: '0.78rem', padding: '5px 10px' }}
          >
            <span>Abrir en {cancion.provOrig || 'YouTube'}</span>
            <ExternalLink size={13} />
          </a>
        )}
      </div>

      {tieneIframeReal ? (
        <iframe
          key={`${cancion.trackId}-${isPlaying}`}
          title={`Reproductor de ${cancion.titulo}`}
          src={iframeSrc}
          width="100%"
          height={esYouTube ? '235' : '152'}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          style={{ borderRadius: 12, display: 'block' }}
        />
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            padding: '12px 14px',
            borderRadius: 12,
            background: 'linear-gradient(120deg, rgba(88, 28, 135, 0.34), rgba(17, 10, 36, 0.86))',
            border: '1px solid rgba(168, 85, 247, 0.22)',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="btn-play-circle"
              style={{ width: 42, height: 42 }}
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pausar muestra' : 'Escuchar muestra de 30 segundos'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
            </button>
            <div>
              <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Vista previa interactiva · {cancion.titulo}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Muestra ambiental ({formatearDuracion(Math.min(30, progresoSeg))} / 0:30).
              </div>
            </div>
          </div>

          <span className="pill-tag">
            <Headphones size={12} />
            <span>Vista previa</span>
          </span>
        </div>
      )}
    </div>
  );
}
