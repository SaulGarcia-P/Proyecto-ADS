import React from 'react';
import { AlertTriangle, RotateCcw, RefreshCw } from 'lucide-react';

export default function ErrorBanner({
  mensaje,
  onRetry,
  onResetQuiz,
  retryLabel = 'Reintentar',
}) {
  if (!mensaje) return null;

  return (
    <div
      role="alert"
      className="animate-in"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
        padding: '14px 18px',
        borderRadius: 16,
        background: 'var(--status-error-bg)',
        border: '1px solid rgba(251, 113, 133, 0.45)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 220 }}>
        <AlertTriangle size={20} color="#fb7185" style={{ flexShrink: 0 }} />
        <span style={{ fontSize: '0.9rem', lineHeight: 1.45, color: '#ffe4e6' }}>{mensaje}</span>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        {onRetry && (
          <button
            type="button"
            className="btn-secondary"
            style={{ borderColor: 'rgba(251, 113, 133, 0.5)', padding: '8px 14px' }}
            onClick={onRetry}
          >
            <RefreshCw size={14} />
            <span>{retryLabel}</span>
          </button>
        )}

        {onResetQuiz && (
          <button
            type="button"
            className="btn-ghost"
            style={{ color: '#fecdd3' }}
            onClick={onResetQuiz}
          >
            <RotateCcw size={14} />
            <span>Reiniciar quiz</span>
          </button>
        )}
      </div>
    </div>
  );
}
