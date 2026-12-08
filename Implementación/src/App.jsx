import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu } from 'lucide-react';
import { QUIZ_PREGUNTAS } from './domain/quizData';
import { crearMensajeFalloAPI } from './domain/errorHandler';
import {
  cargarFavoritosLocales,
  guardarFavoritosLocales,
  guardarNombreVisitante,
  limpiarSesionesLegacy,
  obtenerNombreVisitante,
} from './domain/visitorSession';
import { apiClient } from './services/ApiClient';
import { obtenerMuestraInicial } from './services/mockCatalog';
import { ambientPreview } from './utils/audioPreview';
import { normalizarMoodMasculino } from './utils/genderHelper';

import Sidebar from './components/Sidebar';
import HeroHeader from './components/HeroHeader';
import ConfigModal from './components/ConfigModal';

import LoginPage from './pages/LoginPage';
import QuizPage from './pages/QuizPage';
import ResultadoPage from './pages/ResultadoPage';
import PlaylistPage from './pages/PlaylistPage';
import HistorialPage from './pages/HistorialPage';
import FavoritosPage from './pages/FavoritosPage';

/**
 * App — Componente raíz de presentación FindMus.
 * Opera con sesión única de Invitado, integración con backend y reproductor embebido en cada vista.
 */
export default function App() {
  const muestraInicial = useMemo(() => obtenerMuestraInicial(), []);

  const [showLogin, setShowLogin] = useState(false);
  const [route, setRoute] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [visitorName, setVisitorName] = useState(() => {
    limpiarSesionesLegacy();
    return obtenerNombreVisitante();
  });

  const [configOpen, setConfigOpen] = useState(false);
  const [apiMode, setApiMode] = useState(() => apiClient.mode);
  const [qaSimulation, setQaSimulation] = useState({
    simulateApiError: false,
    simulateUnderFive: false,
  });

  // Cuestionario efímero
  const [preguntas, setPreguntas] = useState(QUIZ_PREGUNTAS);
  const [respuestas, setRespuestas] = useState({});
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState(null);

  // Recomendación actual
  const [resultado, setResultado] = useState({
    cancion: muestraInicial.cancion,
    similarPreview: muestraInicial.playlistPreview,
    moodLabel: normalizarMoodMasculino(muestraInicial.moodLabel),
    isPersonalized: false,
  });

  // Playlist expandida o histórica
  const [playlistActiva, setPlaylistActiva] = useState(null);
  const [playlistLoading, setPlaylistLoading] = useState(false);
  const [playlistError, setPlaylistError] = useState(null);

  // Historial y favoritos
  const [historial, setHistorial] = useState([]);
  const [historialLoading, setHistorialLoading] = useState(false);
  const [historialError, setHistorialError] = useState(null);
  const [favoritos, setFavoritos] = useState(() => cargarFavoritosLocales());

  // Estado de reproducción para reproductor embebido / vista previa fallback
  const [currentTrack, setCurrentTrack] = useState(muestraInicial.cancion);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progresoSeg, setProgresoSeg] = useState(0);
  const [showEmbed, setShowEmbed] = useState(true);

  const favoriteIds = useMemo(
    () => new Set(favoritos.map((item) => item.trackId)),
    [favoritos]
  );

  const cargarHistorial = useCallback(async () => {
    setHistorialLoading(true);
    setHistorialError(null);
    try {
      const data = await apiClient.obtenerHistorial();
      setHistorial(data?.registros || []);
    } catch (err) {
      setHistorialError(crearMensajeFalloAPI(err));
    } finally {
      setHistorialLoading(false);
    }
  }, []);

  useEffect(() => {
    apiClient
      .obtenerCuestionario()
      .then((res) => {
        if (Array.isArray(res?.preguntas) && res.preguntas.length > 0) {
          setPreguntas(res.preguntas);
        }
      })
      .catch(() => {
        // Conserva preguntas locales de respaldo
      });

    cargarHistorial();
  }, [cargarHistorial]);

  // Audio ambiental únicamente cuando la pista no tiene iframe embebido real
  useEffect(() => {
    if (!isPlaying || !currentTrack || currentTrack.embedUrl) {
      ambientPreview.stop();
      return;
    }

    ambientPreview.start(currentTrack.mood || resultado.moodLabel, 0.45);
    const interval = setInterval(() => {
      setProgresoSeg((prev) => (prev + 1 >= 30 ? 0 : prev + 1));
    }, 1000);

    return () => {
      clearInterval(interval);
      ambientPreview.stop();
    };
  }, [isPlaying, currentTrack, resultado.moodLabel]);

  const enrutar = (destino) => {
    setShowLogin(false);
    setRoute(destino);
    if (destino === 'historial') {
      cargarHistorial();
    }
  };

  const handleSaveProfile = ({ nombre }) => {
    setVisitorName(guardarNombreVisitante(nombre));
    setConfigOpen(false);
  };

  const reiniciarQuiz = () => {
    setShowLogin(false);
    setRespuestas({});
    setQuizError(null);
    setPlaylistError(null);
    enrutar('quiz');
  };

  const handleSelectRespuesta = (numero, letra) => {
    setRespuestas((prev) => ({ ...prev, [numero]: letra }));
  };

  const handleSubmitQuiz = async (payload) => {
    setQuizLoading(true);
    setQuizError(null);
    setPlaylistError(null);

    try {
      const data = await apiClient.enviarRespuestas({
        ...payload,
        historialReciente: historial,
      });

      const cancion = data.cancion;
      const similar = data.playlistPreview || [];
      const mood = normalizarMoodMasculino(data.moodLabel || payload.perfilSemilla.moodLabel);

      setResultado({
        cancion,
        similarPreview: similar,
        moodLabel: mood,
        isPersonalized: true,
      });
      setPlaylistActiva(null);
      setCurrentTrack(cancion);
      setProgresoSeg(0);
      setIsPlaying(true);
      setShowEmbed(true);
      await cargarHistorial();
      enrutar('inicio');
    } catch (err) {
      setQuizError(crearMensajeFalloAPI(err));
    } finally {
      setQuizLoading(false);
    }
  };

  const handleExpandPlaylist = async () => {
    if (!resultado?.cancion) return;
    setPlaylistLoading(true);
    setPlaylistError(null);

    try {
      const playlist = await apiClient.solicitarPlaylist(resultado.cancion.trackId);
      setPlaylistActiva(playlist);
      setResultado((prev) => ({
        ...prev,
        similarPreview: playlist.canciones.slice(0, 5),
      }));
      enrutar('playlist');
    } catch (err) {
      const msg = crearMensajeFalloAPI(err);
      setPlaylistError(msg);
      if (err.code === 'INSUFFICIENT_TRACKS') {
        enrutar('playlist');
      }
    } finally {
      setPlaylistLoading(false);
    }
  };

  const handleGenerateHistoricalPlaylist = async () => {
    setPlaylistLoading(true);
    setPlaylistError(null);
    try {
      const playlist = await apiClient.solicitarPlaylistHistorica();
      setPlaylistActiva(playlist);
      enrutar('playlist');
    } catch (err) {
      setHistorialError(crearMensajeFalloAPI(err));
    } finally {
      setPlaylistLoading(false);
    }
  };

  const handlePlayTrack = (track) => {
    if (!track) return;
    if (currentTrack?.trackId === track.trackId) {
      setIsPlaying((p) => !p);
      return;
    }
    setCurrentTrack(track);
    setProgresoSeg(0);
    setIsPlaying(true);
    setShowEmbed(true);
  };

  const handleToggleFavorite = (track) => {
    if (!track) return;
    setFavoritos((prev) => {
      const exists = prev.some((item) => item.trackId === track.trackId);
      const next = exists
        ? prev.filter((item) => item.trackId !== track.trackId)
        : [track, ...prev];
      guardarFavoritosLocales(next);
      return next;
    });
  };

  const handleChangeApiMode = (mode) => {
    setApiMode(mode);
    apiClient.setMode(mode);
  };

  const handleChangeQaSimulation = (partial) => {
    setQaSimulation((prev) => {
      const next = { ...prev, ...partial };
      apiClient.setQaSimulation(next);
      return next;
    });
  };

  if (showLogin) {
    return <LoginPage onContinueGuest={() => setShowLogin(false)} />;
  }

  const featuredTrack = currentTrack || resultado.cancion;

  return (
    <div className="app-shell">
      <Sidebar
        activeRoute={route}
        onNavigate={enrutar}
        onStartQuiz={reiniciarQuiz}
        onOpenConfig={() => setConfigOpen(true)}
        onOpenLogin={() => setShowLogin(true)}
        favoritesCount={favoritos.length}
        historyCount={historial.length}
        hasPlaylist={Boolean(playlistActiva)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div style={{ minWidth: 0 }}>
        <div className="mobile-topbar">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú de navegación"
          >
            <Menu size={22} />
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#fff' }}>FindMus</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            style={{ padding: '7px 14px', fontSize: '0.8rem' }}
            onClick={reiniciarQuiz}
          >
            Tomar quiz
          </button>
        </div>

        <main className="main-stage">
          <HeroHeader
            visitorName={visitorName}
            moodLabel={resultado.moodLabel}
            apiSource={apiClient.lastServedSource}
            isPersonalized={resultado.isPersonalized}
            onStartQuiz={reiniciarQuiz}
            onOpenConfig={() => setConfigOpen(true)}
            onOpenLogin={() => setShowLogin(true)}
          />

          {route === 'inicio' && (
            <ResultadoPage
              cancion={featuredTrack}
              mainTrackId={resultado.cancion?.trackId}
              similarPreview={resultado.similarPreview}
              isPersonalized={resultado.isPersonalized}
              currentTrackId={currentTrack?.trackId}
              isPlaying={isPlaying}
              progresoSeg={progresoSeg}
              isFavorite={favoriteIds.has(featuredTrack?.trackId)}
              showEmbed={showEmbed}
              loadingPlaylist={playlistLoading}
              error={playlistError}
              onTogglePlay={handlePlayTrack}
              onSelectTrack={handlePlayTrack}
              onReturnToMainTrack={() => {
                setCurrentTrack(resultado.cancion);
                setIsPlaying(false);
              }}
              onToggleFavorite={handleToggleFavorite}
              onExpandPlaylist={handleExpandPlaylist}
              onRepeatQuiz={reiniciarQuiz}
              onToggleEmbed={() => setShowEmbed((v) => !v)}
            />
          )}

          {route === 'quiz' && (
            <QuizPage
              preguntas={preguntas}
              respuestas={respuestas}
              onSelectRespuesta={handleSelectRespuesta}
              onResetRespuestas={() => setRespuestas({})}
              onSubmitQuiz={handleSubmitQuiz}
              loading={quizLoading}
              apiError={quizError}
              onClearApiError={() => setQuizError(null)}
            />
          )}

          {route === 'playlist' && (
            <PlaylistPage
              playlist={playlistActiva}
              error={playlistError}
              currentCancion={currentTrack}
              isPlaying={isPlaying}
              progresoSeg={progresoSeg}
              favoriteIds={favoriteIds}
              onPlayTrack={handlePlayTrack}
              onToggleFavorite={handleToggleFavorite}
              onRetry={handleExpandPlaylist}
              onBackToResult={() => enrutar('inicio')}
              onRepeatQuiz={reiniciarQuiz}
            />
          )}

          {route === 'historial' && (
            <HistorialPage
              registros={historial}
              loading={historialLoading || playlistLoading}
              error={historialError}
              currentCancion={currentTrack}
              isPlaying={isPlaying}
              progresoSeg={progresoSeg}
              favoriteIds={favoriteIds}
              onRefresh={cargarHistorial}
              onGenerateHistoricalPlaylist={handleGenerateHistoricalPlaylist}
              onPlayTrack={handlePlayTrack}
              onToggleFavorite={handleToggleFavorite}
              onStartQuiz={reiniciarQuiz}
            />
          )}

          {route === 'favoritos' && (
            <FavoritosPage
              favoritos={favoritos}
              currentCancion={currentTrack}
              isPlaying={isPlaying}
              progresoSeg={progresoSeg}
              favoriteIds={favoriteIds}
              onPlayTrack={handlePlayTrack}
              onToggleFavorite={handleToggleFavorite}
              onStartQuiz={reiniciarQuiz}
            />
          )}
        </main>
      </div>

      <ConfigModal
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        visitorName={visitorName}
        onSaveProfile={handleSaveProfile}
        apiMode={apiMode}
        onChangeApiMode={handleChangeApiMode}
        qaSimulation={qaSimulation}
        onChangeQaSimulation={handleChangeQaSimulation}
      />
    </div>
  );
}
