import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';

type MotionMode = 'system' | 'on' | 'reduced';

interface MotionPreferencesContextValue {
  motionMode: MotionMode;
  reducedMotion: boolean;
  setMotionMode: (mode: MotionMode) => void;
  toggleReducedMotion: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  citadel3dEnabled: boolean;
  toggleCitadel3d: () => void;
}

const MotionPreferencesContext = createContext<MotionPreferencesContextValue | null>(null);

const STORAGE_MOTION_KEY = 'genesis_motion_mode';
const STORAGE_SOUND_KEY = 'genesis_sound_enabled';
const STORAGE_3D_KEY = 'genesis_citadel_3d';

function getSystemPrefersReduced(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function MotionPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [systemReduced, setSystemReduced] = useState<boolean>(getSystemPrefersReduced);
  const [motionMode, setMotionModeState] = useState<MotionMode>(() => {
    if (typeof window === 'undefined') return 'system';
    const saved = window.localStorage.getItem(STORAGE_MOTION_KEY);
    if (saved === 'on' || saved === 'reduced' || saved === 'system') return saved;
    return 'system';
  });

  // Audio always starts muted unless user explicitly opted in
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_SOUND_KEY) === 'true';
  });

  // 3D Infinite Citadel enabled by default unless user toggles off (or reduced motion falls back cleanly)
  const [citadel3dPref, setCitadel3dPref] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem(STORAGE_3D_KEY);
    return saved !== 'false';
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const reducedMotion = motionMode === 'reduced' || (motionMode === 'system' && systemReduced);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', reducedMotion ? 'true' : 'false');
  }, [reducedMotion]);

  const setMotionMode = (mode: MotionMode) => {
    setMotionModeState(mode);
    try {
      window.localStorage.setItem(STORAGE_MOTION_KEY, mode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const toggleReducedMotion = () => {
    const next = reducedMotion ? 'on' : 'reduced';
    setMotionMode(next);
    if (next === 'on' && !citadel3dPref) {
      setCitadel3dPref(true);
      try {
        window.localStorage.setItem(STORAGE_3D_KEY, 'true');
      } catch {
        // Ignore storage failures
      }
    }
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_SOUND_KEY, next ? 'true' : 'false');
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  };

  // Interactive 3D Walkable Castle remains active by default even when OS reduced-motion is set;
  // only explicit user opt-out (2D toggle or explicit Motion: Min) switches to the 2D fallback.
  const citadel3dEnabled = citadel3dPref && motionMode !== 'reduced';

  const toggleCitadel3d = () => {
    const next = !citadel3dEnabled;
    setCitadel3dPref(next);
    if (next && motionMode === 'reduced') {
      setMotionMode('on');
    }
    try {
      window.localStorage.setItem(STORAGE_3D_KEY, next ? 'true' : 'false');
    } catch {
      // Ignore storage failures
    }
  };

  const value = useMemo<MotionPreferencesContextValue>(
    () => ({
      motionMode,
      reducedMotion,
      setMotionMode,
      toggleReducedMotion,
      soundEnabled,
      toggleSound,
      citadel3dEnabled,
      toggleCitadel3d,
    }),
    [motionMode, reducedMotion, soundEnabled, citadel3dEnabled]
  );

  return (
    <MotionPreferencesContext.Provider value={value}>
      <MotionConfig reducedMotion={reducedMotion ? 'always' : 'never'}>{children}</MotionConfig>
    </MotionPreferencesContext.Provider>
  );
}

export function useMotionPreferences(): MotionPreferencesContextValue {
  const ctx = useContext(MotionPreferencesContext);
  if (!ctx) {
    throw new Error('useMotionPreferences must be used within MotionPreferencesProvider');
  }
  return ctx;
}
