import React from 'react';
import {
  Compass,
  Headphones,
  Heart,
  History,
  Home,
  ListMusic,
  LogIn,
  LogOut,
  Settings,
  ArrowRight,
  X,
} from 'lucide-react';

export default function Sidebar({
  activeRoute,
  activeUser,
  onNavigate,
  onStartQuiz,
  onOpenConfig,
  onOpenLogin,
  onLogout,
  favoritesCount,
  historyCount,
  hasPlaylist,
  mobileOpen,
  onCloseMobile,
}) {
  const navItems = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'quiz', label: 'Descubrir', icon: Compass },
    ...(hasPlaylist ? [{ id: 'playlist', label: 'Playlist', icon: ListMusic }] : []),
    { id: 'historial', label: 'Historial', icon: History, badge: historyCount || null },
    { id: 'favoritos', label: 'Favoritos', icon: Heart, badge: favoritesCount || null },
  ];

  return (
    <aside className={`sidebar ${mobileOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
      <div>
        <div className="sidebar-brand" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="fmLogoGrad" x1="0" y1="0" x2="36" y2="36">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <rect x="2" y="13" width="3.6" height="10" rx="1.8" fill="url(#fmLogoGrad)" />
              <rect x="8.5" y="7" width="3.6" height="22" rx="1.8" fill="url(#fmLogoGrad)" />
              <rect x="15" y="3" width="3.8" height="30" rx="1.9" fill="url(#fmLogoGrad)" />
              <rect x="21.5" y="9" width="3.6" height="18" rx="1.8" fill="url(#fmLogoGrad)" />
              <rect x="28" y="12" width="3.6" height="12" rx="1.8" fill="url(#fmLogoGrad)" />
            </svg>
            <span className="sidebar-brand-title">FindMus</span>
          </div>

          {mobileOpen && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onCloseMobile}
              aria-label="Cerrar menú"
              style={{ padding: 6 }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              className={`sidebar-link ${activeRoute === id ? 'is-active' : ''}`}
              onClick={() => {
                onNavigate(id);
                onCloseMobile?.();
              }}
            >
              <span className="sidebar-link-main">
                <Icon size={18} />
                <span>{label}</span>
              </span>
              {badge ? <span className="sidebar-badge">{badge}</span> : null}
            </button>
          ))}
        </nav>
      </div>

      <div>
        <div className="sidebar-cta-card">
          <div className="sidebar-cta-icon">
            <Headphones size={22} />
          </div>
          <h4>¿No sabes qué escuchar?</h4>
          <p>Responde un quiz rápido de 5 preguntas y encuentra tu mood musical.</p>
          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%', padding: '10px 14px', fontSize: '0.84rem' }}
            onClick={() => {
              onStartQuiz();
              onCloseMobile?.();
            }}
          >
            <span>Tomar quiz</span>
            <ArrowRight size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <button
            type="button"
            className="sidebar-link"
            onClick={() => {
              onOpenConfig();
              onCloseMobile?.();
            }}
          >
            <span className="sidebar-link-main">
              <Settings size={18} />
              <span>Configuración</span>
            </span>
          </button>

          {activeUser ? (
            <button
              type="button"
              className="sidebar-link"
              onClick={() => {
                onLogout();
                onCloseMobile?.();
              }}
            >
              <span className="sidebar-link-main">
                <LogOut size={18} />
                <span>Cerrar sesión</span>
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="sidebar-link"
              onClick={() => {
                onOpenLogin();
                onCloseMobile?.();
              }}
            >
              <span className="sidebar-link-main">
                <LogIn size={18} />
                <span>Iniciar sesión</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
