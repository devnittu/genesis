import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { useMotionPreferences } from './MotionPreferencesContext';

export interface ActiveTransition {
  key: number;
  kanjiSeal: string;
  chapterTitle: string;
  location: string;
}

/**
 * Tracks active chapter via IntersectionObserver, syncs URL hash unobtrusively,
 * and triggers an optional non-blocking transition emblem on chapter jump.
 */
export function useActiveChapter(enabledIds?: string[]) {
  const { reducedMotion } = useMotionPreferences();
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashId = window.location.hash.slice(1);
      if (CHAPTERS.some((c) => c.id === hashId)) return hashId;
    }
    return 'prologue';
  });

  const [transitionBanner, setTransitionBanner] = useState<ActiveTransition | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const ids = enabledIds ?? CHAPTERS.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target?.id) {
          setActiveChapterId(top.target.id);
          if (window.location.hash !== `#${top.target.id}`) {
            window.history.replaceState(null, '', `#${top.target.id}`);
          }
        }
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabledIds]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const jumpToChapter = useCallback(
    (chapterId: string, withCurtain = true) => {
      const target = document.getElementById(chapterId);
      const meta = CHAPTERS.find((c) => c.id === chapterId);
      if (!target) return;

      setActiveChapterId(chapterId);
      window.history.replaceState(null, '', `#${chapterId}`);

      if (withCurtain && meta && !reducedMotion) {
        if (timerRef.current) window.clearTimeout(timerRef.current);
        setTransitionBanner({
          key: Date.now(),
          kanjiSeal: meta.kanjiSeal,
          chapterTitle: meta.title,
          location: meta.location,
        });
        timerRef.current = window.setTimeout(() => {
          setTransitionBanner(null);
        }, 680);
      }

      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reducedMotion]
  );

  return {
    activeChapterId,
    transitionBanner,
    jumpToChapter,
  };
}
