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
}

const MotionPreferencesContext = createContext<MotionPreferencesContextValue | null>(null);

const STORAGE_MOTION_KEY = 'genesis_motion_mode';
const STORAGE_SOUND_KEY = 'genesis_sound_enabled';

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
    setMotionMode(reducedMotion ? 'on' : 'reduced');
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

  const value = useMemo<MotionPreferencesContextValue>(
    () => ({
      motionMode,
      reducedMotion,
      setMotionMode,
      toggleReducedMotion,
      soundEnabled,
      toggleSound,
    }),
    [motionMode, reducedMotion, soundEnabled]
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
