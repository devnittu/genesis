/**
 * Subtle gold-leaf & vermilion architectural divider between castle halls.
 */
export function KintsugiDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        height: '18px',
        overflow: 'hidden',
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%' }}
      >
        <path
          className="kintsugi-seam-path"
          d="M0 12 L1440 12"
          fill="none"
          stroke="rgba(212, 166, 90, 0.22)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
