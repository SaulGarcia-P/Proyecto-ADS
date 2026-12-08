import React from 'react';
import { History, ListMusic, RefreshCw, Sparkles } from 'lucide-react';
import ErrorBanner from '../components/ErrorBanner';
import ReproductorEmbed from '../components/ReproductorEmbed';
import TrackListRow from '../components/TrackListRow';

/**
 * HistorialPage: recupera metadatos de canciones recomendadas y permite reproducirlas
 * directamente desde el reproductor embebido o generar una playlist histórica.
 */
export default function HistorialPage({
  registros,
  loading,
  error,
  currentCancion,
  isPlaying,
  progresoSeg,
  favoriteIds,
  onRefresh,
  onGenerateHistoricalPlaylist,
  onPlayTrack,
  onToggleFavorite,
  onStartQuiz,
}) {
  const formatearFecha = (iso) => {
    if (!iso) return '';
    try {
      return new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  const cancionActiva =
    registros.find((reg) => reg.trackId === currentCancion?.trackId) || registros[0] || null;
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
            <History size={13} color="#c084fc" />
            <span>Historial musical</span>
          </span>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>
            Historial de recomendaciones
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Aquí se guardan únicamente las canciones descubiertas para que puedas reproducirlas aquí mismo o armar una playlist histórica.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn-secondary"
            disabled={loading}
            onClick={onRefresh}
          >
            <RefreshCw size={15} />
            <span>Actualizar</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            disabled={loading || registros.length === 0}
            onClick={onGenerateHistoricalPlaylist}
          >
            <ListMusic size={16} />
            <span>Generar Playlist Histórica</span>
          </button>
        </div>
      </div>

      <ErrorBanner mensaje={error} onRetry={onRefresh} />

      {cancionActiva && (
        <ReproductorEmbed
          cancion={cancionActiva}
          isPlaying={reproductorActivo}
          onTogglePlay={() => onPlayTrack(cancionActiva)}
          progresoSeg={progresoSeg}
        />
      )}

      {registros.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {registros.map((reg, idx) => (
            <TrackListRow
              key={`${reg.trackId}-${reg.fechaRecomendacion || idx}`}
              index={idx}
              cancion={reg}
              subtitleExtra={formatearFecha(reg.fechaRecomendacion)}
              isCurrent={currentCancion?.trackId === reg.trackId}
              isPlaying={isPlaying}
              isFavorite={favoriteIds.has(reg.trackId)}
              onPlay={onPlayTrack}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: 36, textAlign: 'center' }}>
          <Sparkles size={34} color="#c084fc" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 8px' }}>Tu historial está esperando tu primer descubrimiento</h3>
          <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Completa el quiz de 5 preguntas para recibir tu primera canción personalizada y guardarla automáticamente aquí.
          </p>
          <button type="button" className="btn-primary" onClick={onStartQuiz}>
            Responder quiz ahora
          </button>
        </div>
      )}
    </section>
  );
}
