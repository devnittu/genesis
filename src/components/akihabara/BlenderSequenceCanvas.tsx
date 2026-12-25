import React, { useEffect, useRef, useState } from 'react';
import { scrollWorldState } from '../../state/scrollStore';

export type AkihabaraTheme = 'night' | 'day';

const TOTAL_FRAMES = 75;
const frameUrl = (theme: AkihabaraTheme, idx: number) =>
  `/world/akihabara_seq/${theme}/frame_${String(Math.min(Math.max(idx, 0), TOTAL_FRAMES - 1)).padStart(2, '0')}.jpg`;

interface BlenderSequenceCanvasProps {
  theme: AkihabaraTheme;
}

export const BlenderSequenceCanvas: React.FC<BlenderSequenceCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Record<AkihabaraTheme, (HTMLImageElement | null)[]>>({
    night: new Array(TOTAL_FRAMES).fill(null),
    day: new Array(TOTAL_FRAMES).fill(null),
  });
  const themeRef = useRef<AkihabaraTheme>(theme);
  const lastDrawnKey = useRef<string>('');
  const [ready, setReady] = useState(false);

  themeRef.current = theme;

  useEffect(() => {
    let cancelled = false;
    const priorityIndices = [0, 8, 16, 24, 32, 42, 54, 64, 74];

    const loadFrame = (t: AkihabaraTheme, idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || framesRef.current[t][idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = frameUrl(t, idx);
        img.onload = async () => {
          try {
            if (img.decode) await img.decode();
          } catch {
            // fallback
          }
          if (!cancelled) framesRef.current[t][idx] = img;
          resolve();
        };
        img.onerror = () => resolve();
      });

    (async () => {
      await Promise.all(priorityIndices.map((idx) => loadFrame(theme, idx)));
      if (!cancelled) {
        lastDrawnKey.current = '';
        setReady(true);
      }

      const remaining = Array.from({ length: TOTAL_FRAMES }, (_, i) => i).filter(
        (i) => !priorityIndices.includes(i)
      );
      for (let i = 0; i < remaining.length; i += 8) {
        if (cancelled) break;
        await Promise.all(remaining.slice(i, i + 8).map((idx) => loadFrame(theme, idx)));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      lastDrawnKey.current = '';
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawCover = (img: HTMLImageElement, px: number, py: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;

      // Slight overscan (1.025x) so pointer parallax never reveals canvas edges
      const scale = Math.max(cw / iw, ch / ih) * 1.025;
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5 - px * 10;
      const dy = (ch - dh) * 0.5 - py * 6;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    let smoothPx = 0;
    let smoothPy = 0;

    const renderLoop = () => {
      scrollWorldState.smoothProgress +=
        (scrollWorldState.progress - scrollWorldState.smoothProgress) * 0.14;
      smoothPx += (scrollWorldState.pointerX - smoothPx) * 0.08;
      smoothPy += (scrollWorldState.pointerY - smoothPy) * 0.08;

      const targetIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(scrollWorldState.smoothProgress * (TOTAL_FRAMES - 1)))
      );

      const curTheme = themeRef.current;
      const pool = framesRef.current[curTheme];
      let img = pool[targetIdx];
      if (!img) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          if (pool[targetIdx - offset]) {
            img = pool[targetIdx - offset];
            break;
          }
          if (pool[targetIdx + offset]) {
            img = pool[targetIdx + offset];
            break;
          }
        }
      }

      const drawKey = `${curTheme}:${targetIdx}:${smoothPx.toFixed(2)}:${smoothPy.toFixed(2)}`;
      if (img && lastDrawnKey.current !== drawKey) {
        drawCover(img, smoothPx, smoothPy);
        lastDrawnKey.current = drawKey;
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [ready]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 bg-[#050712]" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle left-side legibility scrim only (keeps walking character & street clear) */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            theme === 'night'
              ? 'linear-gradient(90deg, rgba(5,7,18,0.64) 0%, rgba(5,7,18,0.24) 46%, rgba(5,7,18,0.08) 100%)'
              : 'linear-gradient(90deg, rgba(15,23,42,0.56) 0%, rgba(15,23,42,0.20) 46%, rgba(15,23,42,0.04) 100%)',
        }}
      />
    </div>
  );
};
