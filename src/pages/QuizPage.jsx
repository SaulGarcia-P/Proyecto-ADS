import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  RotateCcw,
  Shield,
  Sparkles,
} from 'lucide-react';
import { crearMensajePreguntaFaltante } from '../domain/errorHandler';
import { construirPerfilDesdeRespuestas } from '../domain/seedMapper';
import { generarUuidV4 } from '../domain/visitorSession';
import ErrorBanner from '../components/ErrorBanner';

/**
 * QuizPage (Sección 14.5, HU-01, RF-01, RN102, RN106, RN108, RN109).
 * Mantiene respuestas únicamente en memoria de la sesión actual (RN106).
 */
export default function QuizPage({
  preguntas,
  respuestas,
  onSelectRespuesta,
  onResetRespuestas,
  onSubmitQuiz,
  loading,
  apiError,
  onClearApiError,
}) {
  const [preguntaActual, setPreguntaActual] = useState(1);
  const [faltantes, setFaltantes] = useState([]);
  const [validationMsg, setValidationMsg] = useState(null);
  const [quizId] = useState(() => generarUuidV4());
  const autoAdvanceTimerRef = useRef(null);

  const irAPregunta = (destino) => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setPreguntaActual(destino);
  };

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const totalPreguntas = preguntas.length;
  const activeQuestion = useMemo(
    () => preguntas.find((p) => p.numero === preguntaActual) || preguntas[0],
    [preguntas, preguntaActual]
  );

  const totalRespondidas = useMemo(
    () => preguntas.filter((p) => Boolean(respuestas[p.numero])).length,
    [preguntas, respuestas]
  );

  const seleccionarOpcion = (numero, opcionLetra) => {
    onClearApiError?.();
    onSelectRespuesta(numero, opcionLetra);

    setFaltantes((prev) => {
      const next = prev.filter((n) => n !== numero);
      setValidationMsg(next.length > 0 ? crearMensajePreguntaFaltante(next) : null);
      return next;
    });

    if (numero < totalPreguntas) {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
      }
      autoAdvanceTimerRef.current = setTimeout(() => {
        autoAdvanceTimerRef.current = null;
        setPreguntaActual((curr) => (curr === numero ? numero + 1 : curr));
      }, 210);
    }
  };

  const validarCompleto = () => {
    const missingNums = preguntas
      .filter((p) => !respuestas[p.numero])
      .map((p) => p.numero);

    setFaltantes(missingNums);
    if (missingNums.length > 0) {
      setValidationMsg(crearMensajePreguntaFaltante(missingNums));
      irAPregunta(missingNums[0]);
      return false;
    }

    setValidationMsg(null);
    return true;
  };

  const enviarQuiz = () => {
    if (!validarCompleto()) return;

    const perfilSemilla = construirPerfilDesdeRespuestas(respuestas);
    onSubmitQuiz({
      quizId,
      respuestas: {
        Resp_tex: respuestas[1],
        Resp_ep: respuestas[2],
        Resp_val: respuestas[3],
        Resp_desc: respuestas[4],
        Resp_rec: respuestas[5],
      },
      perfilSemilla,
    });
  };

  const handleReset = () => {
    onResetRespuestas();
    setFaltantes([]);
    setValidationMsg(null);
    irAPregunta(1);
    onClearApiError?.();
  };

  if (!activeQuestion) return null;

  const selectedLetter = respuestas[activeQuestion.numero];

  return (
    <section className="quiz-container animate-in" aria-label="Cuestionario de gustos musicales">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>
            Quiz de descubrimiento musical
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Responde las {totalPreguntas} preguntas para descubrir una canción única fuera de tu algoritmo habitual.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="pill-tag">
            <Shield size={13} color="#34d399" />
            <span>Sesión privada</span>
          </span>
          <span className="pill-tag">
            {totalRespondidas} / {totalPreguntas} respondidas
          </span>
        </div>
      </div>

      {/* Stepper de preguntas */}
      <div className="quiz-stepper" role="tablist" aria-label="Progreso del quiz">
        {preguntas.map((q) => {
          const isCurrent = q.numero === preguntaActual;
          const isAnswered = Boolean(respuestas[q.numero]);
          const isMissing = faltantes.includes(q.numero);

          return (
            <button
              key={q.numero}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`quiz-step-pill ${isCurrent ? 'is-current' : ''} ${
                isAnswered ? 'is-answered' : ''
              } ${isMissing ? 'is-missing' : ''}`}
              onClick={() => irAPregunta(q.numero)}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.73rem',
                  color: 'var(--text-muted)',
                  marginBottom: 4,
                }}
              >
                <span>Pregunta {q.numero}</span>
                {isAnswered && <Check size={13} color="#34d399" />}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{q.tituloCorto}</div>
            </button>
          );
        })}
      </div>

      <ErrorBanner
        mensaje={validationMsg || apiError}
        onRetry={apiError ? enviarQuiz : null}
        onResetQuiz={handleReset}
      />

      {/* Tarjeta de pregunta activa */}
      <div className="glass-panel-strong" style={{ padding: 26 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
            gap: 12,
          }}
        >
          <span className="pill-tag">
            Pregunta {activeQuestion.numero} de {totalPreguntas} · {activeQuestion.categoria}
          </span>

          <button type="button" className="btn-ghost" onClick={handleReset}>
            <RotateCcw size={14} />
            <span>Limpiar respuestas</span>
          </button>
        </div>

        <h3 style={{ margin: '0 0 18px', fontSize: '1.35rem', fontWeight: 700 }}>
          {activeQuestion.enunciado}
        </h3>

        <div className="quiz-options-grid">
          {activeQuestion.opciones.map((opt) => {
            const isSelected = selectedLetter === opt.letra;
            return (
              <button
                key={opt.letra}
                type="button"
                className={`quiz-option-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => seleccionarOpcion(activeQuestion.numero, opt.letra)}
                aria-pressed={isSelected}
              >
                <span className="quiz-option-letter">{opt.letra}</span>
                <span style={{ fontSize: '0.92rem', lineHeight: 1.45, color: 'var(--text-primary)' }}>
                  {opt.texto}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navegación del cuestionario */}
        <div
          style={{
            marginTop: 24,
            paddingTop: 18,
            borderTop: '1px solid rgba(168, 85, 247, 0.16)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <button
            type="button"
            className="btn-secondary"
            disabled={preguntaActual <= 1 || loading}
            onClick={() => irAPregunta(Math.max(1, preguntaActual - 1))}
          >
            <ArrowLeft size={16} />
            <span>Anterior</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {preguntaActual < totalPreguntas && (
              <button
                type="button"
                className="btn-secondary"
                disabled={loading}
                onClick={() => irAPregunta(Math.min(totalPreguntas, preguntaActual + 1))}
              >
                <span>Siguiente</span>
                <ArrowRight size={16} />
              </button>
            )}

            <button
              type="button"
              className="btn-primary"
              disabled={loading}
              onClick={enviarQuiz}
            >
              {loading ? (
                <>
                  <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />
                  <span>Calculando canción...</span>
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  <span>Obtener Recomendación</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
