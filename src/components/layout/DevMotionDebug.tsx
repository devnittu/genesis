import { useState } from 'react';
import { Bug, Sparkles, Sword, Volume2, VolumeX, X } from 'lucide-react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import type { SenaPose } from '../../data/chapters';

interface DevMotionDebugProps {
  activeChapterId: string;
  overridePose: SenaPose | null;
  onOverridePose: (pose: SenaPose | null) => void;
  onTriggerTestSlash: () => void;
}

const POSES: SenaPose[] = ['idle', 'draw', 'slash', 'speak', 'welcome'];

/**
 * Development-only animation & state inspector (`import.meta.env.DEV`).
 * Completely excluded from production bundles.
 */
export function DevMotionDebug({
  activeChapterId,
  overridePose,
  onOverridePose,
  onTriggerTestSlash,
}: DevMotionDebugProps) {
  const [open, setOpen] = useState(false);
  const { reducedMotion, toggleReducedMotion, soundEnabled, toggleSound } = useMotionPreferences();

  if (!import.meta.env.DEV) return null;

  return (
    <aside
      aria-label="Development animation inspector"
      className="dev-motion-dock"
      style={{
        position: 'fixed',
        left: '1rem',
        zIndex: 'var(--z-overlay)',
      }}
    >
      <style>{`
        .dev-motion-dock { bottom: 5rem; }
        @media (min-width: 1120px) {
          .dev-motion-dock { bottom: 1rem; }
        }
      `}</style>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-prism btn-prism--ghost"
          style={{
            minHeight: '36px',
            padding: '0.4rem 0.75rem',
            fontSize: '0.72rem',
            fontFamily: 'var(--font-mono)',
            borderColor: 'var(--border-cyan)',
          }}
        >
          <Bug size={14} aria-hidden="true" />
          DEV MOTION
        </button>
      ) : (
        <div
          className="loom-panel"
          style={{
            width: 'min(310px, calc(100vw - 2rem))',
            padding: '0.9rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.65rem',
            }}
          >
            <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
              DEV INSPECTOR // {activeChapterId.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dev inspector"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
              }}
            >
              <X size={15} />
            </button>
          </div>

          <div style={{ marginBottom: '0.65rem' }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Sena Pose Override:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              <button
                type="button"
                onClick={() => onOverridePose(null)}
                className={`btn-prism ${overridePose === null ? 'btn-prism--primary' : 'btn-prism--ghost'}`}
                style={{ minHeight: '28px', padding: '0.2rem 0.45rem', fontSize: '0.68rem' }}
              >
                Auto
              </button>
              {POSES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onOverridePose(p)}
                  className={`btn-prism ${overridePose === p ? 'btn-prism--cyan' : 'btn-prism--ghost'}`}
                  style={{ minHeight: '28px', padding: '0.2rem 0.45rem', fontSize: '0.68rem' }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            <button
              type="button"
              onClick={onTriggerTestSlash}
              className="btn-prism btn-prism--cyan"
              style={{ minHeight: '32px', padding: '0.3rem 0.55rem', fontSize: '0.7rem' }}
            >
              <Sword size={13} aria-hidden="true" />
              Slash VFX
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="btn-prism btn-prism--ghost"
              style={{ minHeight: '32px', padding: '0.3rem 0.55rem', fontSize: '0.7rem' }}
            >
              <Sparkles size={13} aria-hidden="true" />
              {reducedMotion ? 'Motion: Min' : 'Motion: On'}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="btn-prism btn-prism--ghost"
              style={{ minHeight: '32px', padding: '0.3rem 0.55rem', fontSize: '0.7rem' }}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
