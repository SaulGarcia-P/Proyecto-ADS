import React from 'react';
import {
  BadgeCheck,
  Heart,
  ListMusic,
  Pause,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import ErrorBanner from '../components/ErrorBanner';
import ReproductorEmbed from '../components/ReproductorEmbed';
import SimilarPlaylistPanel from '../components/SimilarPlaylistPanel';
import { normalizarMoodMasculino } from '../utils/genderHelper';

/**
 * Vista de resultado principal: muestra la canción recomendada, atribución y reproductor embebido.
 */
export default function ResultadoPage({
  cancion,
  mainTrackId,
  similarPreview,
  isPersonalized,
  currentTrackId,
  isPlaying,
  progresoSeg,
  isFavorite,
  showEmbed,
  loadingPlaylist,
  error,
  onTogglePlay,
  onSelectTrack,
  onReturnToMainTrack,
  onToggleFavorite,
  onExpandPlaylist,
  onRepeatQuiz,
  onToggleEmbed,
}) {
  if (!cancion) return null;

  const isMainPlaying = currentTrackId === cancion.trackId && isPlaying;
  const isViewingSeedTrack = !mainTrackId || cancion.trackId === mainTrackId;

  return (
    <section className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          {isPersonalized ? (
            <>
              Perfecto. Aquí tienes tu recomendación única calculada para tu mood:{' '}
              <Sparkles size={16} style={{ verticalAlign: 'text-bottom', color: '#c084fc' }} />
            </>
          ) : (
            <>
              Muestra destacada del día. Responde el quiz para recibir tu recomendación personalizada:{' '}
              <Sparkles size={16} style={{ verticalAlign: 'text-bottom', color: '#c084fc' }} />
            </>
          )}
        </p>

        {!isPersonalized && (
          <span className="pill-tag">Vista previa inicial · Toma el quiz para calcular la tuya</span>
        )}
      </div>

      <ErrorBanner
        mensaje={error}
        onRetry={onExpandPlaylist}
        onResetQuiz={onRepeatQuiz}
      />

      <div className="discovery-grid">
        {/* Tarjeta principal mejorada del mockup */}
        <article className="glass-panel-strong featured-track-card">
          <div className="featured-track-body">
            <div className="album-art-frame">
              <img src={cancion.portadaUrl} alt={`Portada de ${cancion.titulo}`} />
            </div>

            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                <span className="pill-tag">
                  {isViewingSeedTrack ? 'Recomendación principal' : 'Canción seleccionada'}
                </span>
                <span className="pill-tag">
                  Fuente: {cancion.provOrig || 'YouTube'}
                </span>
                {!isViewingSeedTrack && onReturnToMainTrack && (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '2px 10px', fontSize: '0.75rem' }}
                    onClick={onReturnToMainTrack}
                  >
                    Volver a recomendación principal
                  </button>
                )}
              </div>

              <h2 className="track-title-lg">{cancion.titulo}</h2>

              <div className="track-artist-row">
                <span>{cancion.artista}</span>
                <BadgeCheck size={18} color="#a855f7" aria-label="Artista atribuido" />
              </div>

              <div className="track-attribution">
                Álbum: <strong>{cancion.album || 'Sencillo'}</strong>
                {cancion.year ? ` (${cancion.year})` : ''}
              </div>

              <p className="track-mood-desc">{cancion.descMood}</p>

              {Array.isArray(cancion.etiquetasSemilla) && cancion.etiquetasSemilla.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {cancion.etiquetasSemilla.map((tag) => (
                    <span key={`${tag.categoria}-${tag.valor}`} className="pill-tag" style={{ fontSize: '0.72rem' }}>
                      {tag.categoria}: {tag.categoria === 'mood' ? normalizarMoodMasculino(tag.valor) : tag.valor}
                    </span>
                  ))}
                </div>
              )}

              <div className="track-actions-row">
                <button
                  type="button"
                  className="btn-play-circle"
                  onClick={() => onTogglePlay(cancion)}
                  aria-label={isMainPlaying ? 'Pausar canción recomendada' : 'Reproducir canción recomendada'}
                >
                  {isMainPlaying ? <Pause size={22} /> : <Play size={22} style={{ marginLeft: 3 }} />}
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onToggleFavorite(cancion)}
                >
                  {isFavorite ? (
                    <>
                      <Heart size={16} color="#f472b6" fill="#f472b6" />
                      <span>En favoritos</span>
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      <span>Agregar a favoritos</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn-primary"
                  disabled={loadingPlaylist}
                  onClick={onExpandPlaylist}
                >
                  <ListMusic size={16} />
                  <span>{loadingPlaylist ? 'Expandiendo...' : 'Expandir a Playlist'}</span>
                </button>

                <button type="button" className="btn-ghost" onClick={onToggleEmbed}>
                  <Radio size={15} />
                  <span>{showEmbed ? 'Ocultar reproductor' : 'Mostrar reproductor'}</span>
                </button>

                <button type="button" className="btn-ghost" onClick={onRepeatQuiz}>
                  <RotateCcw size={15} />
                  <span>Repetir Quiz</span>
                </button>
              </div>
            </div>
          </div>

          {showEmbed && (
            <ReproductorEmbed
              cancion={cancion}
              isPlaying={isMainPlaying}
              onTogglePlay={() => onTogglePlay(cancion)}
              progresoSeg={progresoSeg}
            />
          )}
        </article>

        {/* Panel derecho "Playlist similar" */}
        <SimilarPlaylistPanel
          canciones={similarPreview}
          currentTrackId={currentTrackId}
          isPlaying={isPlaying}
          loading={loadingPlaylist}
          onSelectTrack={onSelectTrack}
          onExploreMore={onExpandPlaylist}
        />
      </div>
    </section>
  );
}
