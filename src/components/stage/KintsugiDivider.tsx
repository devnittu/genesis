/**
 * Architectural gold-cyan Kintsugi seam divider between chapters.
 * Stroke animation is owned exclusively by GSAP ScrollTrigger via `.kintsugi-seam-path`.
 */
export function KintsugiDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        height: '28px',
        overflow: 'hidden',
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="kintsugi-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5B85A" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#F5B85A" stopOpacity="0.72" />
            <stop offset="68%" stopColor="#38E2D4" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F5B85A" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          className="kintsugi-seam-path"
          d="M0 18 L280 18 L325 9 L390 25 L520 18 L860 18 L910 8 L965 27 L1045 18 L1440 18"
          fill="none"
          stroke="url(#kintsugi-line-grad)"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}
