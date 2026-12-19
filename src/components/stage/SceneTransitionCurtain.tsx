import { AnimatePresence, motion } from 'motion/react';
import type { ActiveTransition } from '../../controllers/useActiveChapter';

interface SceneTransitionCurtainProps {
  transition: ActiveTransition | null;
}

/**
 * Brief anime chapter title-card wipe (traditional sumi & vermilion seal aesthetic).
 */
export function SceneTransitionCurtain({ transition }: SceneTransitionCurtainProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 'var(--z-overlay)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AnimatePresence>
        {transition && (
          <motion.div
            key={transition.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              padding: '0.85rem 1.85rem',
              borderRadius: '2px',
              background: 'rgba(11, 10, 14, 0.92)',
              border: '1px solid rgba(212, 166, 90, 0.42)',
              borderLeft: '3px solid var(--accent-vermilion)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.76rem',
                letterSpacing: '0.16em',
                color: 'var(--accent-gold)',
                textTransform: 'uppercase',
              }}
            >
              {transition.kanjiSeal} · {transition.location}
            </div>
            <div
              style={{
                marginTop: '0.2rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              {transition.chapterTitle}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
