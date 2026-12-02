import React from 'react';
import { ExternalLink, Heart, Pause, Play } from 'lucide-react';
import { formatearDuracion } from '../utils/coverArt';

export default function TrackListRow({
  index,
  cancion,
  isPlaying,
  isCurrent,
  isFavorite,
  subtitleExtra,
  onPlay,
  onToggleFavorite,
}) {
  return (
    <div
      className={`glass-panel track-list-row ${isCurrent ? 'glass-panel-strong' : ''}`}
    >
      <div
        className="track-row-index"
        style={{ textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}
      >
        {isCurrent && isPlaying ? (
          <div className="eq-bars" aria-label="Reproduciendo">
            <span />
            <span />
            <span />
          </div>
        ) : (
          index + 1
        )}
      </div>

      <div className="similar-thumb" style={{ width: 52, height: 52, borderRadius: 10 }}>
        <img src={cancion.portadaUrl} alt={`Portada de ${cancion.titulo}`} />
      </div>

      <div className="track-row-album" style={{ minWidth: 0 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: '0.94rem',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            color: isCurrent ? '#e9d5ff' : 'var(--text-primary)',
          }}
        >
          {cancion.titulo}
        </div>
        <div
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {cancion.artista}
          {subtitleExtra ? ` · ${subtitleExtra}` : ''}
        </div>
      </div>

      <div className="track-row-album" style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {cancion.album || 'Sencillo'}
        </div>
        <div style={{ fontSize: '0.73rem', color: 'var(--text-subtle)' }}>
          Fuente: {cancion.provOrig || 'Spotify'} (RFX-01)
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
          {formatearDuracion(cancion.duracionSeg || 200)}
        </span>

        <button
          type="button"
          className="btn-ghost"
          style={{ padding: 7 }}
          onClick={() => onToggleFavorite(cancion)}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart
            size={16}
            color={isFavorite ? '#f472b6' : '#c4b5fd'}
            fill={isFavorite ? '#f472b6' : 'none'}
          />
        </button>

        {cancion.externalUrl && (
          <a
            href={cancion.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ padding: 7 }}
            aria-label={`Abrir ${cancion.titulo} en ${cancion.provOrig || 'plataforma externa'}`}
          >
            <ExternalLink size={15} />
          </a>
        )}

        <button
          type="button"
          className="btn-play-circle"
          style={{ width: 38, height: 38 }}
          onClick={() => onPlay(cancion)}
          aria-label={isCurrent && isPlaying ? `Pausar ${cancion.titulo}` : `Reproducir ${cancion.titulo}`}
        >
          {isCurrent && isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
        </button>
      </div>
    </div>
  );
}
