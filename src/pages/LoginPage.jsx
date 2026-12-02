import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Headphones,
  Lock,
  Mail,
  Sparkles,
  User,
  UserCheck,
} from 'lucide-react';
import {
  flexionarMood,
  inferirGeneroPorNombre,
  textoPorGenero,
} from '../utils/genderHelper';
import ErrorBanner from '../components/ErrorBanner';

export default function LoginPage({
  onLogin,
  onRegister,
  onDemoLogin,
  onContinueGuest,
}) {
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [generoPreferido, setGeneroPreferido] = useState('auto');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generoPreview = useMemo(
    () => inferirGeneroPorNombre(nombre || 'Saúl', generoPreferido),
    [nombre, generoPreferido]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (tab === 'login') {
        await onLogin({ email, password });
      } else {
        if (password !== confirmPassword) {
          throw new Error('Las contraseñas no coinciden. Verifica ambos campos.');
        }
        await onRegister({ nombre, email, password, generoPreferido });
      }
    } catch (err) {
      setError(err.message || 'Ocurrió un problema al iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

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

            <h1 style={{ margin: '18px 0 10px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', lineHeight: 1.15 }}>
              Descubre la música que aún no sabes que te encanta.
            </h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.55 }}>
              Inicia sesión para guardar tu experiencia personalizada o explora directamente con nuestro quiz musical de 5 preguntas.
            </p>
          </div>

          <div style={{ position: 'relative', zIndex: 2, marginTop: 28 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 10 }}>
              Acceso rápido de demostración:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onDemoLogin('Saúl')}
              >
                <UserCheck size={15} color="#c084fc" />
                <span>Entrar como Saúl</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => onDemoLogin('Minerva')}
              >
                <UserCheck size={15} color="#f472b6" />
                <span>Entrar como Minerva</span>
              </button>
            </div>
          </div>
        </div>

        {/* Panel derecho formulario Login / Registro */}
        <div className="login-form-pane">
          <div className="login-tabs" role="tablist" aria-label="Opciones de acceso">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              className={`login-tab ${tab === 'login' ? 'is-active' : ''}`}
              onClick={() => {
                setTab('login');
                setError(null);
              }}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              className={`login-tab ${tab === 'register' ? 'is-active' : ''}`}
              onClick={() => {
                setTab('register');
                setError(null);
              }}
            >
              Crear cuenta
            </button>
          </div>

          <div style={{ marginBottom: 18 }}>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.35rem' }}>
              {tab === 'login' ? 'Te damos la bienvenida' : 'Crea tu perfil musical'}
            </h2>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {tab === 'login'
                ? 'Accede con tu correo y contraseña para recuperar tu espacio.'
                : 'Adaptaremos el saludo y tu estado de ánimo automáticamente a tu nombre.'}
            </p>
          </div>

          <ErrorBanner mensaje={error} />

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: error ? 14 : 0 }}>
            {tab === 'register' && (
              <>
                <div>
                  <label htmlFor="auth-nombre" className="field-label">
                    Tu nombre o apodo
                  </label>
                  <div className="input-with-icon">
                    <User size={16} className="input-icon" />
                    <input
                      id="auth-nombre"
                      type="text"
                      className="input-field"
                      placeholder="Ej. Saúl o Minerva"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      maxLength={28}
                      required
                    />
                  </div>
                  {nombre.trim() && (
                    <div className="pill-tag" style={{ marginTop: 8 }}>
                      <Sparkles size={12} color="#c084fc" />
                      <span>
                        Tratamiento: {generoPreview === 'M' ? 'Masculino' : 'Femenino'} · &ldquo;Hoy te sientes... {flexionarMood('Tranquila', generoPreview)}&rdquo; ({textoPorGenero(generoPreview, 'Bienvenida', 'Bienvenido')})
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <span className="field-label">Tratamiento gramatical</span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {[
                      { id: 'auto', label: 'Automático' },
                      { id: 'M', label: 'Masculino' },
                      { id: 'F', label: 'Femenino' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGeneroPreferido(opt.id)}
                        className={generoPreferido === opt.id ? 'btn-primary' : 'btn-secondary'}
                        style={{ padding: '7px 8px', fontSize: '0.78rem' }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="field-label">
                Correo electrónico
              </label>
              <div className="input-with-icon">
                <Mail size={16} className="input-icon" />
                <input
                  id="auth-email"
                  type="email"
                  className="input-field"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" className="field-label">
                Contraseña
              </label>
              <div className="input-with-icon">
                <Lock size={16} className="input-icon" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  style={{ paddingRight: 42 }}
                  placeholder={tab === 'login' ? 'Ingresa tu contraseña' : 'Mínimo 6 caracteres'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                    padding: 4,
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {tab === 'register' && (
              <div>
                <label htmlFor="auth-confirm-password" className="field-label">
                  Confirmar contraseña
                </label>
                <div className="input-with-icon">
                  <Lock size={16} className="input-icon" />
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    className="input-field"
                    placeholder="Repite tu contraseña"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', padding: '12px 18px', marginTop: 4 }}
            >
              <span>
                {loading
                  ? 'Procesando...'
                  : tab === 'login'
                  ? 'Entrar a FindMus'
                  : 'Crear cuenta y entrar'}
              </span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div
            style={{
              marginTop: 18,
              paddingTop: 16,
              borderTop: '1px solid rgba(168, 85, 247, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              textAlign: 'center',
            }}
          >
            <button
              type="button"
              className="btn-ghost"
              style={{ width: '100%' }}
              onClick={onContinueGuest}
            >
              Continuar como invitado sin cuenta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
