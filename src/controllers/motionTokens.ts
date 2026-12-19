import type { Variants, Transition } from 'motion/react';

export const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_BLADE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 26,
  mass: 0.9,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 140,
  damping: 22,
};

export const panelRevealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_CINEMATIC },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_CINEMATIC },
  },
};
