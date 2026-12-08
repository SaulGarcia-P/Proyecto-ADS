import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import ReproductorEmbed from '../components/ReproductorEmbed';
import TrackListRow from '../components/TrackListRow';

export default function FavoritosPage({
  favoritos,
  currentCancion,
  isPlaying,
  progresoSeg,
  favoriteIds,
  onPlayTrack,
  onToggleFavorite,
  onStartQuiz,
}) {
  const cancionActiva =
    favoritos.find((fav) => fav.trackId === currentCancion?.trackId) || favoritos[0] || null;
  const reproductorActivo =
    Boolean(isPlaying && cancionActiva && currentCancion?.trackId === cancionActiva.trackId);

  return (
    <section className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        className="glass-panel-strong"
        style={{
          padding: 22,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <span className="pill-tag" style={{ marginBottom: 8 }}>
            <Heart size={13} color="#f472b6" />
            <span>Colección personal en tu navegador</span>
          </span>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>
            Tus canciones favoritas
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Temas que marcaste durante tus sesiones de descubrimiento musical, listos para reproducirse aquí.
          </p>
        </div>

        <button type="button" className="btn-primary" onClick={onStartQuiz}>
          <Sparkles size={16} />
          <span>Descubrir más música</span>
        </button>
      </div>

      {cancionActiva && (
        <ReproductorEmbed
          cancion={cancionActiva}
          isPlaying={reproductorActivo}
          onTogglePlay={() => onPlayTrack(cancionActiva)}
          progresoSeg={progresoSeg}
        />
      )}

      {favoritos.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {favoritos.map((track, idx) => (
            <TrackListRow
              key={track.trackId}
              index={idx}
              cancion={track}
              isCurrent={currentCancion?.trackId === track.trackId}
              isPlaying={isPlaying}
              isFavorite={favoriteIds.has(track.trackId)}
              onPlay={onPlayTrack}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: 36, textAlign: 'center' }}>
          <Heart size={34} color="#f472b6" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 8px' }}>Aún no agregas canciones a favoritos</h3>
          <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Pulsa &ldquo;Agregar a favoritos&rdquo; en tu recomendación o en cualquier fila de playlist para guardarla aquí.
          </p>
          <button type="button" className="btn-secondary" onClick={onStartQuiz}>
            Ir al quiz
          </button>
        </div>
      )}
    </section>
  );
}
