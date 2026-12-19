import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionPreferences } from './MotionPreferencesContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP + ScrollTrigger choreography strictly scoped to non-Motion DOM elements:
 * - `.scene-backdrop-gsap`: subtle vertical parallax across desktop scenes.
 * - `.kintsugi-seam-path`: hairline golden SVG crack reveal on scroll entry.
 *
 * Never targets any `motion.*` element to uphold strict property ownership.
 */
export function useScrollChoreography(rootRef: RefObject<HTMLElement | null>) {
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia('(min-width: 900px)').matches;

      if (isDesktop) {
        const backdrops = root.querySelectorAll<HTMLElement>('.scene-backdrop-gsap');
        backdrops.forEach((backdrop) => {
          const triggerSection = backdrop.closest('section') ?? backdrop;
          gsap.fromTo(
            backdrop,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: triggerSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }

      const seamPaths = root.querySelectorAll<SVGPathElement>('.kintsugi-seam-path');
      seamPaths.forEach((path) => {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 600;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: path,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef, reducedMotion]);
}
