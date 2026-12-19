import { AnimatePresence, motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';

interface SlashVfxOverlayProps {
  slashId: number;
  visible: boolean;
}

/**
 * Traditional anime ink-and-gold Prism-Edge slash arc (no neon sci-fi lasers).
 */
export function SlashVfxOverlay({ slashId, visible }: SlashVfxOverlayProps) {
  const { reducedMotion } = useMotionPreferences();

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 'var(--z-vfx)',
        overflow: 'hidden',
      }}
    >
      <AnimatePresence>
        {visible && (
          <motion.svg
            key={slashId}
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid slice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.12 : 0.25 }}
            style={{ width: '100%', height: '100%' }}
          >
            <defs>
              <linearGradient id={`blade-gold-${slashId}`} x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4A65A" stopOpacity="0" />
                <stop offset="45%" stopColor="#F5DEB0" stopOpacity="0.95" />
                <stop offset="82%" stopColor="#C94038" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#FFF7E6" stopOpacity="0" />
              </linearGradient>
            </defs>

            <motion.path
              d="M 120 490 Q 430 330 705 100"
              fill="none"
              stroke={`url(#blade-gold-${slashId})`}
              strokeWidth="5"
              strokeLinecap="round"
              initial={reducedMotion ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0.92 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: 0 }
                  : { pathLength: 1, opacity: [0.95, 1, 0] }
              }
              transition={{ duration: reducedMotion ? 0.45 : 0.62, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.path
              d="M 160 515 Q 455 360 725 135"
              fill="none"
              stroke="#E8C788"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={reducedMotion ? { pathLength: 1, opacity: 0.55 } : { pathLength: 0, opacity: 0.8 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: 0 }
                  : { pathLength: 1, opacity: [0.85, 0.9, 0] }
              }
              transition={{
                duration: reducedMotion ? 0.45 : 0.7,
                delay: reducedMotion ? 0 : 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}
