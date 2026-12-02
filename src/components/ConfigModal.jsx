import React, { useEffect, useMemo, useState } from 'react';
import { ShieldCheck, Sliders, Sparkles, X } from 'lucide-react';
import {
  flexionarMood,
  inferirGeneroPorNombre,
  textoPorGenero,
} from '../utils/genderHelper';

export default function ConfigModal({
  open,
  onClose,
  visitorName,
  generoPreferido,
  onSaveProfile,
  apiMode,
  onChangeApiMode,
  qaSimulation,
  onChangeQaSimulation,
}) {
  const [nameInput, setNameInput] = useState(visitorName);
  const [genderInput, setGenderInput] = useState(generoPreferido || 'auto');

  useEffect(() => {
    if (open) {
      setNameInput(visitorName);
      setGenderInput(generoPreferido || 'auto');
    }
  }, [open, visitorName, generoPreferido]);

  const generoPreview = useMemo(
    () => inferirGeneroPorNombre(nameInput || visitorName, genderInput),
    [nameInput, visitorName, genderInput]
  );

  if (!open) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile({ nombre: nameInput, generoPreferido: genderInput });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Configuración de FindMus"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(6, 3, 14, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: 16,
      }}
    >
      <div className="glass-panel-strong animate-in" style={{ width: '100%', maxWidth: 520, padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sliders size={19} color="#c084fc" />
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Configuración de FindMus</h2>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="Cerrar configuración">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label htmlFor="visitor-name-input" style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
              Tu nombre de bienvenida
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="visitor-name-input"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Ej. Saúl o Minerva"
                maxLength={28}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1px solid rgba(168, 85, 247, 0.35)',
                  background: 'rgba(10, 6, 22, 0.8)',
                  color: '#fff',
                }}
              />
              <button type="submit" className="btn-primary" style={{ padding: '10px 16px' }}>
                Guardar
              </button>
            </div>

            <div className="pill-tag" style={{ marginTop: 8 }}>
              <Sparkles size={12} color="#c084fc" />
              <span>
                Tratamiento: {generoPreview === 'M' ? 'Masculino' : 'Femenino'} · &ldquo;Hoy te sientes... {flexionarMood('Tranquila', generoPreview)}&rdquo; ({textoPorGenero(generoPreview, 'Bienvenida', 'Bienvenido')})
              </span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
              Adaptación de género gramatical
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { id: 'auto', label: 'Automático' },
                { id: 'M', label: 'Masculino' },
                { id: 'F', label: 'Femenino' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGenderInput(opt.id)}
                  className={genderInput === opt.id ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '8px 10px', fontSize: '0.78rem' }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
              Fuente de recomendaciones
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { id: 'auto', label: 'Auto (Respaldo)' },
                { id: 'demo', label: 'Catálogo Local' },
                { id: 'live', label: 'Servidor API' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeApiMode(opt.id)}
                  className={apiMode === opt.id ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '8px 10px', fontSize: '0.78rem' }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Pruebas de resiliencia del sistema
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.83rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={qaSimulation.simulateApiError}
                onChange={(e) =>
                  onChangeQaSimulation({ simulateApiError: e.target.checked })
                }
              />
              <span>Simular fallo o tiempo de espera del servicio musical</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.83rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={qaSimulation.simulateUnderFive}
                onChange={(e) =>
                  onChangeQaSimulation({ simulateUnderFive: e.target.checked })
                }
              />
              <span>Simular playlist con menos de 5 canciones afines</span>
            </label>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              paddingTop: 4,
            }}
          >
            <ShieldCheck size={16} color="#34d399" style={{ flexShrink: 0 }} />
            <span>
              Privacidad: Tus respuestas del quiz viven únicamente en la sesión actual del navegador y nunca se guardan en base de datos.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
