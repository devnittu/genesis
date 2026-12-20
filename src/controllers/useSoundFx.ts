import { useCallback, useRef } from 'react';
import { useMotionPreferences } from './MotionPreferencesContext';

/**
 * Procedural Web Audio sound effects (zero copyrighted audio files).
 * Includes a realistic cast-bronze Japanese Bonsho temple bell synthesis
 * with wooden striker impact and detuned inharmonic shimmering overtones.
 */
export function useSoundFx() {
  const { soundEnabled } = useMotionPreferences();
  const audioCtxRef = useRef<AudioContext | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playChime = useCallback(
    (freq = 587.33) => {
      if (!soundEnabled) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.16);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    },
    [soundEnabled, ensureContext]
  );

  const playDoorSlide = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.42);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.55;
    }

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.42);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }, [soundEnabled, ensureContext]);

  /**
   * Realistic Japanese Bonsho cast-bronze temple bell:
   * 1. Heavy wooden Shumoku beam strike thud + filtered metallic transient
   * 2. Inharmonic bronze bell partials (hum, prime, minor-3rd tierce, quint, nominal)
   * 3. Slight dual-oscillator detuning producing authentic "uneri" slow shimmering decay
   */
  const playTempleBell = useCallback(
    (allowDirectTrigger = false) => {
      if (!soundEnabled && !allowDirectTrigger) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // Master warm low-pass filter so metallic strike blooms smoothly
      const bellBus = ctx.createBiquadFilter();
      bellBus.type = 'lowpass';
      bellBus.frequency.setValueAtTime(2400, now);
      bellBus.frequency.exponentialRampToValueAtTime(420, now + 3.6);
      bellBus.connect(ctx.destination);

      // 1. Wooden striker beam thump (Shumoku impact)
      const thudOsc = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thudOsc.type = 'triangle';
      thudOsc.frequency.setValueAtTime(135, now);
      thudOsc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      thudGain.gain.setValueAtTime(0.24, now);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      thudOsc.connect(thudGain);
      thudGain.connect(ctx.destination);
      thudOsc.start(now);
      thudOsc.stop(now + 0.24);

      // Short metallic clang transient
      const clangBufSize = Math.floor(ctx.sampleRate * 0.08);
      const clangBuf = ctx.createBuffer(1, clangBufSize, ctx.sampleRate);
      const clangData = clangBuf.getChannelData(0);
      for (let i = 0; i < clangBufSize; i++) {
        clangData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / clangBufSize, 2.5);
      }
      const clangSrc = ctx.createBufferSource();
      clangSrc.buffer = clangBuf;
      const clangFilter = ctx.createBiquadFilter();
      clangFilter.type = 'bandpass';
      clangFilter.frequency.setValueAtTime(920, now);
      clangFilter.Q.setValueAtTime(3.0, now);
      const clangGain = ctx.createGain();
      clangGain.gain.setValueAtTime(0.16, now);
      clangGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      clangSrc.connect(clangFilter);
      clangFilter.connect(clangGain);
      clangGain.connect(ctx.destination);
      clangSrc.start(now);

      // 2. Detuned Bronze Partial Matrix (produces slow authentic Bonsho "waaang-waaang" beat)
      const f0 = 110.0; // Deep A2 bronze hum
      const partials = [
        { ratio: 1.0, detuneHz: 0.75, amp: 0.19, dur: 5.8 }, // Deep hum + slow 0.75 Hz uneri beat
        { ratio: 2.0, detuneHz: 1.1, amp: 0.13, dur: 4.5 },  // Prime strike octave
        { ratio: 2.38, detuneHz: 0.9, amp: 0.085, dur: 3.6 }, // Classic bronze minor-third tierce
        { ratio: 3.01, detuneHz: 1.3, amp: 0.055, dur: 2.7 }, // Quint shimmer
        { ratio: 4.18, detuneHz: 1.8, amp: 0.032, dur: 1.8 }, // Upper bronze clang
        { ratio: 5.42, detuneHz: 0.0, amp: 0.018, dur: 0.9 }, // Initial bright rim ring
      ];

      partials.forEach(({ ratio, detuneHz, amp, dur }) => {
        const baseFreq = f0 * ratio;

        const oscA = ctx.createOscillator();
        const gainA = ctx.createGain();
        oscA.type = 'sine';
        oscA.frequency.setValueAtTime(baseFreq, now);
        gainA.gain.setValueAtTime(0.0001, now);
        gainA.gain.exponentialRampToValueAtTime(amp, now + 0.015);
        gainA.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        oscA.connect(gainA);
        gainA.connect(bellBus);
        oscA.start(now);
        oscA.stop(now + dur + 0.05);

        if (detuneHz > 0) {
          const oscB = ctx.createOscillator();
          const gainB = ctx.createGain();
          oscB.type = 'sine';
          oscB.frequency.setValueAtTime(baseFreq + detuneHz, now);
          gainB.gain.setValueAtTime(0.0001, now);
          gainB.gain.exponentialRampToValueAtTime(amp * 0.72, now + 0.02);
          gainB.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          oscB.connect(gainB);
          gainB.connect(bellBus);
          oscB.start(now);
          oscB.stop(now + dur + 0.05);
        }
      });
    },
    [soundEnabled, ensureContext]
  );

  const playPrismSlash = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(1120, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.42);

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.exponentialRampToValueAtTime(0.08, now + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);
  }, [soundEnabled, ensureContext]);

  return { playChime, playDoorSlide, playTempleBell, playPrismSlash };
}
