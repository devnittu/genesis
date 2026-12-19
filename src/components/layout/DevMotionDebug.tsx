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
        @media (min-width: 1180px) {
          .dev-motion-dock { bottom: 1rem; }
        }
      `}</style>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-anime btn-anime--ghost"
          style={{
            minHeight: '34px',
            padding: '0.35rem 0.7rem',
            fontSize: '0.72rem',
          }}
        >
          <Bug size={14} aria-hidden="true" />
          DEV
        </button>
      ) : (
        <div
          className="washi-sheet"
          style={{
            width: 'min(300px, calc(100vw - 2rem))',
            padding: '0.85rem',
            fontSize: '0.75rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.6rem',
            }}
          >
            <span style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>
              DEV · {activeChapterId.toUpperCase()}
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

          <div style={{ marginBottom: '0.6rem' }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              Sena Pose:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              <button
                type="button"
                onClick={() => onOverridePose(null)}
                className={`btn-anime ${overridePose === null ? 'btn-anime--primary' : 'btn-anime--ghost'}`}
                style={{ minHeight: '28px', padding: '0.18rem 0.45rem', fontSize: '0.68rem' }}
              >
                Auto
              </button>
              {POSES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onOverridePose(p)}
                  className={`btn-anime ${overridePose === p ? 'btn-anime--gold' : 'btn-anime--ghost'}`}
                  style={{ minHeight: '28px', padding: '0.18rem 0.45rem', fontSize: '0.68rem' }}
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
              className="btn-anime btn-anime--gold"
              style={{ minHeight: '30px', padding: '0.25rem 0.55rem', fontSize: '0.7rem' }}
            >
              <Sword size={13} aria-hidden="true" />
              Slash VFX
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="btn-anime btn-anime--ghost"
              style={{ minHeight: '30px', padding: '0.25rem 0.55rem', fontSize: '0.7rem' }}
            >
              <Sparkles size={13} aria-hidden="true" />
              {reducedMotion ? 'Motion: Min' : 'Motion: On'}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="btn-anime btn-anime--ghost"
              style={{ minHeight: '30px', padding: '0.25rem 0.55rem', fontSize: '0.7rem' }}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
