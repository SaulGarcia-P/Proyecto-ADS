import React from 'react';
import {
  Heart,
  LogIn,
  LogOut,
  RotateCcw,
  Sparkles,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { flexionarMood, textoPorGenero } from '../utils/genderHelper';

export default function HeroHeader({
  visitorName,
  genero,
  activeUser,
  moodLabel,
  apiSource,
  isPersonalized,
  onStartQuiz,
  onOpenConfig,
  onOpenLogin,
  onLogout,
}) {
  const initial = (visitorName || 'M').trim().charAt(0).toUpperCase();
  const moodFlexionado = flexionarMood(moodLabel || 'Tranquila', genero);
  const badgeTexto = isPersonalized
    ? 'Perfil musical listo'
    : activeUser
    ? textoPorGenero(genero, 'Bienvenida de nuevo', 'Bienvenido de nuevo')
    : textoPorGenero(genero, 'Modo invitada', 'Modo invitado');

  return (
    <header className="hero-header">
      {/* Ondas neón animadas en el fondo del Hero */}
      <svg
        className="hero-waves-bg"
        viewBox="0 0 1100 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="waveLineA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(168, 85, 247, 0)" />
            <stop offset="45%" stopColor="rgba(168, 85, 247, 0.55)" />
            <stop offset="80%" stopColor="rgba(236, 72, 153, 0.45)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
          </linearGradient>
          <linearGradient id="waveLineB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
            <stop offset="55%" stopColor="rgba(192, 132, 252, 0.42)" />
            <stop offset="100%" stopColor="rgba(99, 102, 241, 0.12)" />
          </linearGradient>
        </defs>
        <path
          d="M280,190 C440,120 530,220 710,145 C860,82 965,165 1120,68"
          fill="none"
          stroke="url(#waveLineA)"
          strokeWidth="2.4"
        />
        <path
          d="M310,205 C470,138 560,230 740,158 C880,102 985,180 1130,86"
          fill="none"
          stroke="url(#waveLineB)"
          strokeWidth="1.6"
        />
        <path
          d="M340,218 C495,155 595,238 770,170 C900,120 1005,195 1135,105"
          fill="none"
          stroke="url(#waveLineB)"
          strokeWidth="1.1"
        />
        <path
          d="M360,175 C515,98 625,205 795,128 C935,64 1020,138 1125,45"
          fill="none"
          stroke="url(#waveLineA)"
          strokeWidth="1.3"
          opacity="0.7"
        />
        <circle cx="640" cy="48" r="1.8" fill="#e9d5ff" opacity="0.85" />
        <circle cx="845" cy="70" r="2.2" fill="#c084fc" opacity="0.75" />
        <circle cx="968" cy="145" r="1.6" fill="#f5d0fe" opacity="0.85" />
        <circle cx="515" cy="150" r="1.5" fill="#d8b4fe" opacity="0.7" />
      </svg>

      <div className="hero-left-group">
        <div className="hero-headphones-wrap" aria-hidden="true">
          <svg viewBox="0 0 130 130" fill="none">
            <defs>
              <linearGradient id="hpNeon" x1="12" y1="15" x2="115" y2="115">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="55%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <path
              d="M27 72 C25 38 44 18 66 18 C88 18 106 38 103 72"
              stroke="url(#hpNeon)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M34 70 C33 43 48 26 66 26 C84 26 98 43 96 70"
              stroke="url(#hpNeon)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.75"
            />
            <rect
              x="16"
              y="66"
              width="18"
              height="36"
              rx="9"
              stroke="url(#hpNeon)"
              strokeWidth="3.5"
              fill="rgba(139, 92, 246, 0.14)"
            />
            <rect
              x="95"
              y="66"
              width="18"
              height="36"
              rx="9"
              stroke="url(#hpNeon)"
              strokeWidth="3.5"
              fill="rgba(168, 85, 247, 0.14)"
            />
            <path
              d="M52 78 Q58 66 64 78 T76 76"
              stroke="#e9d5ff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M112 24 L112 40 M112 24 L122 21 L122 36"
              stroke="#c084fc"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="109" cy="41" r="3" fill="#c084fc" />
            <circle cx="119" cy="37" r="3" fill="#f472b6" />
            <path
              d="M20 34 L20 26 M16 30 L24 30"
              stroke="#e9d5ff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div>
          <div className="hero-greeting">
            <span>Hola {visitorName}</span>
            <Heart size={16} color="#c084fc" />
            <span className="pill-tag" style={{ fontSize: '0.7rem', padding: '2px 9px' }}>
              {badgeTexto}
            </span>
          </div>
          <h1 className="hero-subtitle">Hoy te sientes...</h1>
          <span className="hero-mood-word">{moodFlexionado}</span>
        </div>
      </div>

      <div className="hero-right-actions">
        <button
          type="button"
          className="visitor-chip"
          onClick={onOpenConfig}
          title="Configuración de perfil y género"
        >
          <span className="visitor-avatar">{initial}</span>
          <span>
            {visitorName} ·{' '}
            {activeUser
              ? textoPorGenero(genero, 'Conectada', 'Conectado')
              : textoPorGenero(genero, 'Invitada', 'Invitado')}
          </span>
          {apiSource === 'api' ? (
            <Wifi size={14} color="#34d399" />
          ) : (
            <WifiOff size={14} color="#c084fc" />
          )}
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {activeUser ? (
            <button
              type="button"
              className="btn-ghost"
              onClick={onLogout}
              title="Cerrar sesión actual"
            >
              <LogOut size={15} />
              <span>Cerrar sesión</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-ghost"
              onClick={onOpenLogin}
              title="Iniciar sesión o crear cuenta"
            >
              <LogIn size={15} />
              <span>Iniciar sesión</span>
            </button>
          )}

          <button type="button" className="btn-secondary" onClick={onStartQuiz}>
            {isPersonalized ? <RotateCcw size={15} /> : <Sparkles size={15} />}
            <span>{isPersonalized ? 'Repetir quiz' : 'Personalizar con quiz'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
