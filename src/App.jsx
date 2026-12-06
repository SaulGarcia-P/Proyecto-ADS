import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu } from 'lucide-react';
import { QUIZ_PREGUNTAS } from './domain/quizData';
import { crearMensajeFalloAPI } from './domain/errorHandler';
import {
  cargarFavoritosLocales,
  guardarFavoritosLocales,
  guardarNombreVisitante,
  guardarPreferenciaGenero,
  obtenerNombreVisitante,
  obtenerPreferenciaGenero,
} from './domain/visitorSession';
import { apiClient } from './services/ApiClient';
import {
  cerrarSesionLocal,
  guardarSesionActiva,
  iniciarSesionDemoPorNombre,
  iniciarSesionLocal,
  obtenerSesionActiva,
  registrarUsuarioLocal,
} from './services/authService';
import { obtenerMuestraInicial } from './services/mockCatalog';
import { ambientPreview } from './utils/audioPreview';
import { inferirGeneroPorNombre } from './utils/genderHelper';

import Sidebar from './components/Sidebar';
import HeroHeader from './components/HeroHeader';
import PlayerBar from './components/PlayerBar';
import ConfigModal from './components/ConfigModal';

import LoginPage from './pages/LoginPage';
import QuizPage from './pages/QuizPage';
import ResultadoPage from './pages/ResultadoPage';
import PlaylistPage from './pages/PlaylistPage';
import HistorialPage from './pages/HistorialPage';
import FavoritosPage from './pages/FavoritosPage';

/**
 * App — Componente raíz de presentación FindMus.
 * Coordina autenticación/modo invitado, género gramatical automático, quiz, recomendaciones y reproductor.
 */
export default function App() {
  const muestraInicial = useMemo(() => obtenerMuestraInicial(), []);

  const [activeUser, setActiveUser] = useState(() => obtenerSesionActiva());
  const [showLogin, setShowLogin] = useState(() => !obtenerSesionActiva());
  const [route, setRoute] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [visitorName, setVisitorName] = useState(() => {
    const user = obtenerSesionActiva();
    return user?.nombre || obtenerNombreVisitante();
  });
  const [generoPreferido, setGeneroPreferido] = useState(() => {
    const user = obtenerSesionActiva();
    return user?.generoPreferido || obtenerPreferenciaGenero();
  });

  const genero = useMemo(
    () => inferirGeneroPorNombre(visitorName, generoPreferido),
    [visitorName, generoPreferido]
  );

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
    moodLabel: muestraInicial.moodLabel,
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

  // Reproductor continuo
  const [currentTrack, setCurrentTrack] = useState(muestraInicial.cancion);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progresoSeg, setProgresoSeg] = useState(84);
  const [volume, setVolume] = useState(0.5);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);

  const favoriteIds = useMemo(
    () => new Set(favoritos.map((item) => item.trackId)),
    [favoritos]
  );

  const activeQueue = useMemo(() => {
    if (playlistActiva?.canciones?.length > 0) {
      return playlistActiva.canciones;
    }
    return [resultado.cancion, ...resultado.similarPreview].filter(Boolean);
  }, [playlistActiva, resultado]);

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

  // Sincronización de audio ambiental y barra de tiempo
  useEffect(() => {
    if (!isPlaying || !currentTrack) {
      ambientPreview.stop();
      return;
    }

    if (currentTrack.embedUrl) {
      ambientPreview.stop();
      setShowEmbed(true);
    } else {
      ambientPreview.start(currentTrack.mood || resultado.moodLabel, volume);
    }
    const interval = setInterval(() => {
      setProgresoSeg((prev) => {
        const dur = currentTrack.duracionSeg || 195;
        if (prev + 1 >= dur) {
          return repeat ? 0 : dur;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      ambientPreview.stop();
    };
  }, [isPlaying, currentTrack, repeat, resultado.moodLabel]);

  useEffect(() => {
    ambientPreview.setVolume(volume);
  }, [volume]);

  const enrutar = (destino) => {
    setRoute(destino);
    if (destino === 'historial') {
      cargarHistorial();
    }
  };

  const aplicarPerfilAutenticado = (usuario) => {
    if (!usuario) return;
    setActiveUser(usuario);
    setVisitorName(guardarNombreVisitante(usuario.nombre));
    setGeneroPreferido(guardarPreferenciaGenero(usuario.generoPreferido || 'auto'));
    setShowLogin(false);
    enrutar('inicio');
  };

  const handleLogin = async ({ email, password }) => {
    const usuario = await iniciarSesionLocal({ email, password });
    aplicarPerfilAutenticado(usuario);
  };

  const handleRegister = async ({ nombre, email, password, generoPreferido: pref }) => {
    const usuario = await registrarUsuarioLocal({
      nombre,
      email,
      password,
      generoPreferido: pref,
    });
    aplicarPerfilAutenticado(usuario);
  };

  const handleDemoLogin = (nombreDemo) => {
    const usuario = iniciarSesionDemoPorNombre(nombreDemo);
    aplicarPerfilAutenticado(usuario);
  };

  const handleContinueGuest = () => {
    setShowLogin(false);
    enrutar('inicio');
  };

  const handleLogout = () => {
    cerrarSesionLocal();
    setActiveUser(null);
    setIsPlaying(false);
    setShowLogin(true);
  };

  const handleSaveProfile = ({ nombre, generoPreferido: pref }) => {
    const limpio = guardarNombreVisitante(nombre);
    const prefGuardada = guardarPreferenciaGenero(pref);
    setVisitorName(limpio);
    setGeneroPreferido(prefGuardada);

    if (activeUser) {
      const actualizado = guardarSesionActiva({
        ...activeUser,
        nombre: limpio,
        generoPreferido: prefGuardada,
      });
      setActiveUser(actualizado);
    }
    setConfigOpen(false);
  };

  const reiniciarQuiz = () => {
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
      const mood = data.moodLabel || payload.perfilSemilla.moodLabel;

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
    if (track.embedUrl) {
      setShowEmbed(true);
    }
  };

  const handlePrevNext = (direction) => {
    if (activeQueue.length === 0) return;
    const idx = activeQueue.findIndex((t) => t.trackId === currentTrack?.trackId);
    let nextIdx;

    if (shuffle && activeQueue.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * activeQueue.length);
      } while (nextIdx === idx);
    } else {
      nextIdx = (idx + direction + activeQueue.length) % activeQueue.length;
    }

    setCurrentTrack(activeQueue[nextIdx]);
    setProgresoSeg(0);
    setIsPlaying(true);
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
    return (
      <LoginPage
        onLogin={handleLogin}
        onRegister={handleRegister}
        onDemoLogin={handleDemoLogin}
        onContinueGuest={handleContinueGuest}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeRoute={route}
        activeUser={activeUser}
        onNavigate={enrutar}
        onStartQuiz={reiniciarQuiz}
        onOpenConfig={() => setConfigOpen(true)}
        onOpenLogin={() => setShowLogin(true)}
        onLogout={handleLogout}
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
            genero={genero}
            activeUser={activeUser}
            moodLabel={resultado.moodLabel}
            apiSource={apiClient.lastServedSource}
            isPersonalized={resultado.isPersonalized}
            onStartQuiz={reiniciarQuiz}
            onOpenConfig={() => setConfigOpen(true)}
            onOpenLogin={() => setShowLogin(true)}
            onLogout={handleLogout}
          />

          {route === 'inicio' && (
            <ResultadoPage
              cancion={currentTrack || resultado.cancion}
              genero={genero}
              similarPreview={resultado.similarPreview}
              isPersonalized={resultado.isPersonalized}
              currentTrackId={currentTrack?.trackId}
              isPlaying={isPlaying}
              progresoSeg={progresoSeg}
              isFavorite={favoriteIds.has(resultado.cancion?.trackId)}
              showEmbed={showEmbed}
              loadingPlaylist={playlistLoading}
              error={playlistError}
              onTogglePlay={handlePlayTrack}
              onSelectTrack={handlePlayTrack}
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
              favoriteIds={favoriteIds}
              onPlayTrack={handlePlayTrack}
              onToggleFavorite={handleToggleFavorite}
              onStartQuiz={reiniciarQuiz}
            />
          )}
        </main>
      </div>

      <PlayerBar
        cancion={currentTrack}
        isPlaying={isPlaying}
        progresoSeg={progresoSeg}
        volume={volume}
        shuffle={shuffle}
        repeat={repeat}
        isFavorite={favoriteIds.has(currentTrack?.trackId)}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onSeek={setProgresoSeg}
        onVolumeChange={setVolume}
        onPrev={() => handlePrevNext(-1)}
        onNext={() => handlePrevNext(1)}
        onToggleShuffle={() => setShuffle((s) => !s)}
        onToggleRepeat={() => setRepeat((r) => !r)}
        onToggleFavorite={handleToggleFavorite}
        onOpenPlaylist={() => {
          if (playlistActiva) {
            enrutar('playlist');
          } else {
            handleExpandPlaylist();
          }
        }}
        onToggleEmbedDrawer={() => {
          setShowEmbed((v) => !v);
          enrutar('inicio');
        }}
      />

      <ConfigModal
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        visitorName={visitorName}
        generoPreferido={generoPreferido}
        onSaveProfile={handleSaveProfile}
        apiMode={apiMode}
        onChangeApiMode={handleChangeApiMode}
        qaSimulation={qaSimulation}
        onChangeQaSimulation={handleChangeQaSimulation}
      />
    </div>
  );
}
