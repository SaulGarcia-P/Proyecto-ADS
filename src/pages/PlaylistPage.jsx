import React from 'react';
import { ArrowLeft, ListMusic, Play, RotateCcw, Sparkles } from 'lucide-react';
import ErrorBanner from '../components/ErrorBanner';
import ReproductorEmbed from '../components/ReproductorEmbed';
import TrackListRow from '../components/TrackListRow';

/**
 * PlaylistPage (Sección 14.5, HU-03, RF-03, RF-05, RN104, RN107).
 */
export default function PlaylistPage({
  playlist,
  error,
  currentCancion,
  isPlaying,
  progresoSeg,
  favoriteIds,
  onPlayTrack,
  onToggleFavorite,
  onRetry,
  onBackToResult,
  onRepeatQuiz,
}) {
  const canciones = playlist?.canciones || [];
  const esHistorica = playlist?.tipo === 'HISTORICA';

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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <span className="pill-tag">
              <Sparkles size={13} color="#c084fc" />
              <span>{esHistorica ? 'Playlist Histórica (RF-05)' : 'Playlist Derivada (RF-03 · RN107)'}</span>
            </span>
            {canciones.length > 0 && (
              <span className="pill-tag">
                {canciones.length} {canciones.length === 1 ? 'canción afín' : 'canciones afines'}
              </span>
            )}
          </div>

          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>
            {esHistorica
              ? 'Tus recomendaciones acumuladas'
              : `Inspirada en: ${playlist?.semillaTitulo || 'tu canción semilla'}`}
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            {esHistorica
              ? 'Colección generada a partir del historial anónimo de descubrimientos.'
              : 'Lista expandida tomando tu canción principal recomendada como semilla (mínimo 5 pistas por RN104).'}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {canciones.length > 0 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => onPlayTrack(canciones[0])}
            >
              <Play size={16} />
              <span>Reproducir lista</span>
            </button>
          )}

          <button type="button" className="btn-secondary" onClick={onBackToResult}>
            <ArrowLeft size={15} />
            <span>Volver al resultado</span>
          </button>

          <button type="button" className="btn-ghost" onClick={onRepeatQuiz}>
            <RotateCcw size={15} />
            <span>Repetir Quiz</span>
          </button>
        </div>
      </div>

      <ErrorBanner
        mensaje={error}
        onRetry={onRetry}
        onResetQuiz={onRepeatQuiz}
      />

      {currentCancion && canciones.some((c) => c.trackId === currentCancion.trackId) && (
        <ReproductorEmbed
          cancion={currentCancion}
          isPlaying={isPlaying}
          onTogglePlay={() => onPlayTrack(currentCancion)}
          progresoSeg={progresoSeg}
        />
      )}

      {canciones.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {canciones.map((track, idx) => (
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
        !error && (
          <div className="glass-panel" style={{ padding: 34, textAlign: 'center' }}>
            <ListMusic size={34} color="#a78bfa" style={{ marginBottom: 10 }} />
            <h3 style={{ margin: '0 0 8px' }}>Aún no hay una playlist generada</h3>
            <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Completa el quiz o pulsa &ldquo;Expandir a Playlist&rdquo; desde una recomendación principal.
            </p>
            <button type="button" className="btn-primary" onClick={onRepeatQuiz}>
              Tomar Quiz ahora
            </button>
          </div>
        )
      )}
    </section>
  );
}
