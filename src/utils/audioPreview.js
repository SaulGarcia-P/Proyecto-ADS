import { normalizarMoodMasculino } from './genderHelper.js';

/**
 * Motor ligero de audio Web Audio API para generar una atmósfera ambiental sutil durante las muestras
 * en modo demostración cuando no hay una URL de previsualización externa.
 */
class AmbientPreviewEngine {
  constructor() {
    this.ctx = null;
    this.gainNode = null;
    this.oscillators = [];
    this.isActive = false;
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0;
      this.gainNode.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  start(mood = 'Tranquilo', volume = 0.2) {
    const ctx = this._ensureContext();
    if (!ctx || !this.gainNode) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.stop();

    const chordsByMood = {
      Tranquilo: [220, 261.63, 329.63, 392], // Am7
      Melancólico: [196, 233.08, 293.66, 349.23], // Gm7
      Festivo: [261.63, 329.63, 392, 493.88], // Cmaj7
      Rebelde: [164.81, 246.94, 329.63], // E5
      Sofisticado: [246.94, 293.66, 369.99, 440], // Bm7
      Visionario: [233.08, 293.66, 349.23, 466.16], // Bbmaj7
    };

    const moodKey = normalizarMoodMasculino(mood);
    const freqs = chordsByMood[moodKey] || chordsByMood.Tranquilo;
    const now = ctx.currentTime;

    this.oscillators = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, now);

      osc.connect(filter);
      filter.connect(this.gainNode);
      osc.start(now);
      return osc;
    });

    const targetGain = Math.min(0.055, Math.max(0, volume * 0.055));
    this.gainNode.gain.cancelScheduledValues(now);
    this.gainNode.gain.setTargetAtTime(targetGain, now, 0.25);
    this.isActive = true;
  }

  setVolume(volume) {
    if (!this.ctx || !this.gainNode || !this.isActive) return;
    const targetGain = Math.min(0.055, Math.max(0, volume * 0.055));
    this.gainNode.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.08);
  }

  stop() {
    if (this.ctx && this.gainNode) {
      const now = this.ctx.currentTime;
      this.gainNode.gain.setTargetAtTime(0, now, 0.08);
    }
    this.oscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ya detenido
      }
    });
    this.oscillators = [];
    this.isActive = false;
  }
}

export const ambientPreview = new AmbientPreviewEngine();
