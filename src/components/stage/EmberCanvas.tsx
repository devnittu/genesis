import { useEffect, useRef } from 'react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  isBurst: boolean;
}

interface EmberCanvasProps {
  burstKey?: number;
  className?: string;
}

/**
 * Lightweight 2D ember & slash-spark particle layer.
 * Automatically pauses offscreen via IntersectionObserver, caps count on mobile,
 * and renders nothing when reduced motion is active.
 */
export function EmberCanvas({ burstKey = 0, className = '' }: EmberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const visibleRef = useRef<boolean>(true);
  const { reducedMotion } = useMotionPreferences();

  // Trigger slash spark burst without recreating animation loop
  useEffect(() => {
    if (reducedMotion || burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 600;
    const isMobile = w < 768;
    const count = isMobile ? 12 : 28;

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const startX = w * (0.35 + t * 0.45);
      const startY = h * (0.72 - t * 0.45);
      const angle = -Math.PI * 0.25 + (Math.random() - 0.5) * 1.1;
      const speed = 1.6 + Math.random() * 3.6;

      particlesRef.current.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        size: 1.6 + Math.random() * 2.8,
        alpha: 0.95,
        decay: 0.016 + Math.random() * 0.015,
        color: i % 2 === 0 ? '242, 192, 120' : '201, 64, 56',
        isBurst: true,
      });
    }
  }, [burstKey, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = canvas.clientWidth || 800;
    let height = canvas.clientHeight || 600;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 800;
      height = canvas.clientHeight || 600;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ambientTarget = width < 768 ? 8 : 18;

    const spawnAmbient = (): Particle => ({
      x: Math.random() * width,
      y: height * (0.25 + Math.random() * 0.75),
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.22 - Math.random() * 0.42,
      size: 1 + Math.random() * 2,
      alpha: 0.2 + Math.random() * 0.45,
      decay: 0,
      color: Math.random() > 0.35 ? '242, 192, 120' : '243, 193, 200',
      isBurst: false,
    });

    particlesRef.current = Array.from({ length: ambientTarget }, spawnAmbient);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    window.addEventListener('resize', syncSize);

    const tick = () => {
      animId = window.requestAnimationFrame(tick);
      if (!visibleRef.current) return;

      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.isBurst) {
          p.vy += 0.04;
          p.alpha -= p.decay;
          if (p.alpha <= 0.02) {
            list.splice(i, 1);
            continue;
          }
        } else {
          if (p.y < -12) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 8;
          if (p.x > width + 10) p.x = -8;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', syncSize);
      io.disconnect();
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 'var(--z-canvas)',
      }}
    />
  );
}
