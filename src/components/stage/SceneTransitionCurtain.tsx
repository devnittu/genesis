import { AnimatePresence, motion } from 'motion/react';
import type { ActiveTransition } from '../../controllers/useActiveChapter';

interface SceneTransitionCurtainProps {
  transition: ActiveTransition | null;
}

/**
 * Brief non-blocking anime title-card wipe triggered during intentional chapter jumps.
 * Automatically pointer-events: none so it never interrupts scrolling or keyboard use.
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
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              padding: '0.85rem 1.75rem',
              borderRadius: '8px',
              background: 'rgba(7, 10, 20, 0.9)',
              border: '1px solid var(--border-brass-strong)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 28px rgba(56, 226, 212, 0.2)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                color: 'var(--accent-cyan)',
                textTransform: 'uppercase',
              }}
            >
              {transition.chapterCode} // {transition.location}
            </div>
            <div
              style={{
                marginTop: '0.15rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 700,
                color: 'var(--accent-gold-bright)',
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
