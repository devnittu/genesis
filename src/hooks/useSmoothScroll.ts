import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollWorldState, updateProgressBar } from '../state/scrollStore';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function scrollToSection(id: string, immediate = false) {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (activeLenis && !prefersReduced) {
    activeLenis.scrollTo(target, {
      offset: 0,
      immediate,
      duration: immediate ? 0 : 1.15,
    });
  } else {
    target.scrollIntoView({ behavior: immediate || prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }
}

export function scrollToTop(immediate = true) {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateNativeProgress = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const prog = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      scrollWorldState.progress = prog;
      updateProgressBar(prog);
    };

    const onPointerMove = (e: PointerEvent) => {
      scrollWorldState.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      scrollWorldState.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onPointerDown = () => {
      scrollWorldState.clickPulse = 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    if (prefersReduced) {
      updateNativeProgress();
      window.addEventListener('scroll', updateNativeProgress, { passive: true });
      return () => {
        window.removeEventListener('scroll', updateNativeProgress);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    activeLenis = lenis;

    lenis.on('scroll', (e) => {
      const prog = typeof e.progress === 'number' ? e.progress : 0;
      scrollWorldState.progress = Math.min(Math.max(prog, 0), 1);
      scrollWorldState.velocity = e.velocity || 0;
      updateProgressBar(scrollWorldState.progress);
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    updateNativeProgress();

    const refreshOnReady = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refreshOnReady);
    window.addEventListener('load', refreshOnReady);

    return () => {
      window.removeEventListener('load', refreshOnReady);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      gsap.ticker.remove(tick);
      lenis.destroy();
      activeLenis = null;
    };
  }, []);
}
