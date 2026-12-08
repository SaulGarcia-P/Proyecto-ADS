import React from 'react';
import {
  ArrowLeft,
  Construction,
  Headphones,
  Lock,
  Mail,
  Sparkles,
  UserCheck,
} from 'lucide-react';

export default function LoginPage({ onContinueGuest }) {
  return (
    <div className="login-shell">
      <div className="glass-panel-strong login-card animate-in">
        {/* Panel izquierdo visual FindMus */}
        <div className="login-hero-pane">
          <svg
            className="hero-waves-bg"
            viewBox="0 0 600 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-20,320 C120,220 240,360 390,235 C490,150 560,210 640,100"
              fill="none"
              stroke="rgba(168, 85, 247, 0.48)"
              strokeWidth="2.4"
            />
            <path
              d="M-20,350 C140,255 260,390 420,260 C515,180 570,240 640,130"
              fill="none"
              stroke="rgba(236, 72, 153, 0.34)"
              strokeWidth="1.6"
            />
          </svg>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="fmLoginLogo" x1="0" y1="0" x2="36" y2="36">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
                <rect x="2" y="13" width="3.6" height="10" rx="1.8" fill="url(#fmLoginLogo)" />
                <rect x="8.5" y="7" width="3.6" height="22" rx="1.8" fill="url(#fmLoginLogo)" />
                <rect x="15" y="3" width="3.8" height="30" rx="1.9" fill="url(#fmLoginLogo)" />
                <rect x="21.5" y="9" width="3.6" height="18" rx="1.8" fill="url(#fmLoginLogo)" />
                <rect x="28" y="12" width="3.6" height="12" rx="1.8" fill="url(#fmLoginLogo)" />
              </svg>
              <span className="sidebar-brand-title" style={{ fontSize: '1.5rem' }}>
                FindMus
              </span>
            </div>

            <div className="login-headphones-badge" aria-hidden="true">
              <Headphones size={34} color="#e9d5ff" />
            </div>

            <h1 style={{ margin: '18px 0 10px', fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', lineHeight: 1.15 }}>
              Bienvenido a FindMus
            </h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.55 }}>
              Explora recomendaciones musicales únicas, playlists afines y tu reproductor embebido directamente como Invitado.
            </p>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              marginTop: 28,
              padding: 14,
              borderRadius: 14,
              background: 'rgba(139, 92, 246, 0.14)',
              border: '1px solid rgba(192, 132, 252, 0.28)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.86rem', color: '#e9d5ff' }}>
              <UserCheck size={16} color="#c084fc" />
              <span>Acceso libre como Invitado</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
              No necesitas crear una cuenta para responder el quiz, escuchar tus canciones en el reproductor embebido ni consultar tu historial.
            </p>
          </div>
        </div>

        {/* Panel derecho Login en construcción */}
        <div className="login-form-pane">
          <div style={{ marginBottom: 16 }}>
            <span
              className="pill-tag"
              style={{
                background: 'rgba(251, 191, 36, 0.14)',
                borderColor: 'rgba(251, 191, 36, 0.42)',
                color: '#fde68a',
                marginBottom: 12,
              }}
            >
              <Construction size={14} color="#fbbf24" />
              <span>Módulo en construcción</span>
            </span>

            <h2 style={{ margin: '0 0 8px', fontSize: '1.45rem', fontWeight: 800 }}>
              Inicio de sesión en construcción
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              Estamos trabajando en el sistema de cuentas personales para sincronizar tus favoritos e historial entre dispositivos. Por ahora, entra directamente como <strong>Invitado</strong>.
            </p>
          </div>

          {/* Vista previa deshabilitada del próximo formulario */}
          <div
            style={{
              padding: 16,
              borderRadius: 16,
              background: 'rgba(255, 255, 255, 0.025)',
              border: '1px dashed rgba(168, 85, 247, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              opacity: 0.65,
              marginBottom: 18,
            }}
            aria-disabled="true"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              <span>Vista previa del próximo acceso</span>
              <span className="pill-tag" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                <Sparkles size={11} />
                <span>Próximamente</span>
              </span>
            </div>

            <div>
              <label htmlFor="preview-email" className="field-label">
                Correo electrónico
              </label>
              <div className="input-with-icon">
                <Mail size={16} className="input-icon" />
                <input
                  id="preview-email"
                  type="email"
                  className="input-field"
                  value="invitado@findmus.app"
                  disabled
                  readOnly
                />
              </div>
            </div>

            <div>
              <label htmlFor="preview-pass" className="field-label">
                Contraseña
              </label>
              <div className="input-with-icon">
                <Lock size={16} className="input-icon" />
                <input
                  id="preview-pass"
                  type="password"
                  className="input-field"
                  value="••••••••••"
                  disabled
                  readOnly
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%', padding: '12px 18px' }}
            onClick={onContinueGuest}
          >
            <ArrowLeft size={16} />
            <span>Continuar como Invitado</span>
          </button>
        </div>
      </div>
    </div>
  );
}
