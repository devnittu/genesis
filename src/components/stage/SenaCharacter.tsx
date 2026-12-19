import { useEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import type { SenaPose } from '../../data/chapters';

const POSE_ASSET_MAP: Record<SenaPose, { src: string; alt: string; scaleBoost?: number }> = {
  idle: {
    src: '/assets/character/sena-idle.webp',
    alt: 'Sena Mizuki, Warden of the First Loom, standing poised in midnight-indigo jacket and slate culottes',
  },
  draw: {
    src: '/assets/character/sena-draw.webp',
    alt: 'Sena Mizuki gripping her brass astrolabe-guard Prism-Edge spirit blade in draw-ready stance',
  },
  speak: {
    src: '/assets/character/sena-speak.webp',
    alt: 'Sena Mizuki gesturing warmly while introducing Genesis',
  },
  slash: {
    src: '/assets/character/sena-slash.webp',
    alt: 'Sena Mizuki executing a sweeping diagonal Prism-Edge blade arc',
    scaleBoost: 1.05,
  },
  welcome: {
    src: '/assets/character/sena-welcome.webp',
    alt: 'Sena Mizuki standing in an open welcoming stance with Prism-Edge lowered at her side',
  },
};

interface SenaCharacterProps {
  pose: SenaPose;
  height?: string;
  enableParallax?: boolean;
  eager?: boolean;
  className?: string;
}

let posesPreloaded = false;

/**
 * Multi-state 2D cel-shaded character controller for Sena Mizuki.
 * Uses transparent state PNG/WebPs anchored to one canonical sheet,
 * with subtle Motion breathing and spring pose transitions.
 */
export function SenaCharacter({
  pose,
  height = 'clamp(340px, 58vh, 590px)',
  enableParallax = true,
  eager = true,
  className = '',
}: SenaCharacterProps) {
  const { reducedMotion } = useMotionPreferences();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (posesPreloaded) return;
    posesPreloaded = true;
    // Preload all 5 Sena pose cutouts once per session so state swaps never flash
    Object.values(POSE_ASSET_MAP).forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!enableParallax || reducedMotion) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 9;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enableParallax, reducedMotion, pointerX, pointerY]);

  const activeAsset = POSE_ASSET_MAP[pose];

  return (
    <div
      data-sena-pose={pose}
      className={className}
      style={{
        position: 'relative',
        height,
        width: '100%',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {/* Concentric Brass Astrolabe Halo Behind Character */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={reducedMotion ? undefined : { duration: 48, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: '6%',
          width: 'min(82%, 370px)',
          height: 'auto',
          opacity: 0.34,
          zIndex: 0,
        }}
      >
        <circle
          cx="180"
          cy="180"
          r="158"
          fill="none"
          stroke="#F5B85A"
          strokeWidth="1"
          strokeDasharray="10 8"
        />
        <circle cx="180" cy="180" r="126" fill="none" stroke="#38E2D4" strokeWidth="0.9" />
        <polygon
          points="180,28 312,256 48,256"
          fill="none"
          stroke="#F5B85A"
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
      </motion.svg>

      {/* Subtle Grounding Aura Below Boots */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '2%',
          width: '62%',
          maxWidth: '300px',
          height: '28px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(56, 226, 212, 0.25) 0%, rgba(245, 184, 90, 0.12) 45%, rgba(7, 10, 20, 0) 75%)',
          zIndex: 1,
        }}
      />

      {/* Pointer Parallax Layer */}
      <motion.div
        style={{
          position: 'relative',
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          x: reducedMotion ? 0 : springX,
          y: reducedMotion ? 0 : springY,
          zIndex: 2,
        }}
      >
        {/* Subtle Breathing Layer */}
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, -5, 0],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 4.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          style={{
            position: 'relative',
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={pose}
              src={activeAsset.src}
              alt={activeAsset.alt}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: pose === 'slash' ? 0.95 : 0.98,
                      x: pose === 'slash' ? 14 : 6,
                    }
              }
              animate={{
                opacity: 1,
                scale: activeAsset.scaleBoost ?? 1,
                x: 0,
              }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.98,
                      x: -6,
                    }
              }
              transition={{
                duration: reducedMotion ? 0.12 : pose === 'slash' ? 0.18 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                maxHeight: '100%',
                maxWidth: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                filter: 'drop-shadow(0 18px 28px rgba(4, 7, 16, 0.72))',
              }}
            />
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
