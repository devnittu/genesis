import { AnimatePresence, motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';

interface SlashVfxOverlayProps {
  slashId: number;
  visible: boolean;
}

/**
 * Choreographed geometric SVG Prism-Edge slash arc and astrolabe resonance flare.
 * Uses transform/opacity/pathLength only. Avoids harsh strobe flashing.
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
              <linearGradient id={`prism-cyan-${slashId}`} x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38E2D4" stopOpacity="0" />
                <stop offset="45%" stopColor="#38E2D4" stopOpacity="0.95" />
                <stop offset="78%" stopColor="#F5B85A" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`prism-gold-${slashId}`} x1="10%" y1="90%" x2="90%" y2="10%">
                <stop offset="0%" stopColor="#F5B85A" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFD992" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38E2D4" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Primary Prism-Edge Arc */}
            <motion.path
              d="M 110 490 Q 430 330 710 95"
              fill="none"
              stroke={`url(#prism-cyan-${slashId})`}
              strokeWidth="6"
              strokeLinecap="round"
              initial={reducedMotion ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0.9 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: 0 }
                  : { pathLength: 1, opacity: [0.95, 1, 0] }
              }
              transition={{ duration: reducedMotion ? 0.45 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Secondary Drafting Harmonic Arc */}
            <motion.path
              d="M 155 515 Q 455 360 725 135"
              fill="none"
              stroke={`url(#prism-gold-${slashId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reducedMotion ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0.85 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: 0 }
                  : { pathLength: 1, opacity: [0.85, 0.9, 0] }
              }
              transition={{
                duration: reducedMotion ? 0.45 : 0.72,
                delay: reducedMotion ? 0 : 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            {/* Astrolabe Impact Ring */}
            <motion.circle
              cx="490"
              cy="285"
              r="58"
              fill="none"
              stroke="#38E2D4"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              initial={reducedMotion ? { scale: 1, opacity: 0.4 } : { scale: 0.35, opacity: 0.9 }}
              animate={
                reducedMotion
                  ? { scale: 1, opacity: 0 }
                  : { scale: 1.55, opacity: [0.9, 0] }
              }
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}
