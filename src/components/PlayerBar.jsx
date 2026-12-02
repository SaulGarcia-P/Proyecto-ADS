import React from 'react';
import {
  Heart,
  ListMusic,
  Maximize2,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatearDuracion } from '../utils/coverArt';

export default function PlayerBar({
  cancion,
  isPlaying,
  progresoSeg,
  volume,
  shuffle,
  repeat,
  isFavorite,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  onPrev,
  onNext,
  onToggleShuffle,
  onToggleRepeat,
  onToggleFavorite,
  onOpenPlaylist,
  onToggleEmbedDrawer,
}) {
  if (!cancion) return null;

  const total = cancion.duracionSeg || 195;
  const muted = volume === 0;

  return (
    <footer className="player-bar" aria-label="Reproductor continuo">
      {/* Info canción actual */}
      <div className="player-now">
        <div className="player-cover">
          <img src={cancion.portadaUrl} alt={`Portada de ${cancion.titulo}`} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: '0.9rem',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {cancion.titulo}
          </div>
          <div
            style={{
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {cancion.artista} · {cancion.provOrig}
          </div>
        </div>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => onToggleFavorite(cancion)}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          style={{ padding: 8 }}
        >
          <Heart
            size={18}
            color={isFavorite ? '#f472b6' : '#c4b5fd'}
            fill={isFavorite ? '#f472b6' : 'none'}
          />
        </button>
      </div>

      {/* Controles centrales */}
      <div className="player-controls-col">
        <div className="player-buttons">
          <button
            type="button"
            className="btn-ghost"
            onClick={onToggleShuffle}
            aria-label="Reproducción aleatoria"
            style={{ padding: 6, color: shuffle ? '#c084fc' : 'var(--text-muted)' }}
          >
            <Shuffle size={16} />
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={onPrev}
            aria-label="Canción anterior"
            style={{ padding: 6 }}
          >
            <SkipBack size={18} />
          </button>

          <button
            type="button"
            className="btn-play-circle"
            style={{ width: 42, height: 42 }}
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={onNext}
            aria-label="Siguiente canción"
            style={{ padding: 6 }}
          >
            <SkipForward size={18} />
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={onToggleRepeat}
            aria-label="Repetir pista"
            style={{ padding: 6, color: repeat ? '#c084fc' : 'var(--text-muted)' }}
          >
            <Repeat size={16} />
          </button>
        </div>

        <div className="player-progress-row">
          <span>{formatearDuracion(progresoSeg)}</span>
          <input
            type="range"
            className="range-slider"
            min={0}
            max={total}
            value={Math.min(progresoSeg, total)}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Progreso de reproducción"
          />
          <span>{formatearDuracion(total)}</span>
        </div>
      </div>

      {/* Herramientas derechas */}
      <div className="player-right-tools">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => onVolumeChange(muted ? 0.5 : 0)}
          aria-label={muted ? 'Activar sonido' : 'Silenciar'}
          style={{ padding: 6 }}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <input
          type="range"
          className="range-slider"
          style={{ width: 88 }}
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="Volumen"
        />

        <button
          type="button"
          className="btn-ghost"
          onClick={onOpenPlaylist}
          aria-label="Ver playlist actual"
          title="Ir a la playlist"
          style={{ padding: 6 }}
        >
          <ListMusic size={18} />
        </button>

        <button
          type="button"
          className="btn-ghost"
          onClick={onToggleEmbedDrawer}
          aria-label="Mostrar widget embebido"
          title="Alternar reproductor embebido"
          style={{ padding: 6 }}
        >
          <Maximize2 size={16} />
        </button>
      </div>
    </footer>
  );
}
