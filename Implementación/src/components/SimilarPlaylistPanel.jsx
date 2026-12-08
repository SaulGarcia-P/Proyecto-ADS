import React from 'react';
import { ChevronRight, Headphones, Play, Sparkles } from 'lucide-react';

export default function SimilarPlaylistPanel({
  canciones = [],
  currentTrackId,
  isPlaying,
  loading,
  onSelectTrack,
  onExploreMore,
}) {
  return (
    <aside className="glass-panel similar-panel" aria-label="Playlist similar">
      <div className="similar-panel-header">
        <h3>
          <Sparkles size={16} color="#c084fc" />
          <span>Playlist similar</span>
        </h3>
        <button
          type="button"
          className="btn-ghost"
          onClick={onExploreMore}
          style={{ padding: '4px 8px', fontSize: '0.8rem' }}
          aria-label="Abrir vista completa de playlist"
        >
          <ChevronRight size={17} />
        </button>
      </div>

      <div className="similar-track-list">
        {canciones.slice(0, 5).map((track) => {
          const active = track.trackId === currentTrackId;
          return (
            <button
              key={track.trackId}
              type="button"
              className={`similar-track-item ${active ? 'is-playing' : ''}`}
              onClick={() => onSelectTrack(track)}
            >
              <div className="similar-thumb">
                <img src={track.portadaUrl} alt={track.titulo} />
              </div>

              <div className="similar-meta">
                <div className="similar-title">{track.titulo}</div>
                <div className="similar-artist">{track.artista}</div>
              </div>

              <div>
                {active && isPlaying ? (
                  <div className="eq-bars" aria-label="Reproduciendo">
                    <span />
                    <span />
                    <span />
                  </div>
                ) : (
                  <Play size={14} color="#a78bfa" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="btn-secondary"
        style={{ width: '100%', marginTop: 4 }}
        disabled={loading}
        onClick={onExploreMore}
      >
        <Headphones size={16} color="#c084fc" />
        <span>{loading ? 'Expandiendo playlist...' : 'Explorar más'}</span>
      </button>
    </aside>
  );
}
