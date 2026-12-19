import { ChevronLeft, ChevronRight, FastForward } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';

interface ChapterRailProps {
  activeChapterId: string;
  onJump: (chapterId: string) => void;
}

/**
 * Dual-mode navigation rail:
 * - Desktop: sleek right-edge vertical astrolabe chapter compass.
 * - Mobile/Tablet: compact bottom-edge prev/next/skip-to-prizes quick bar.
 */
export function ChapterRail({ activeChapterId, onJump }: ChapterRailProps) {
  const currentIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const current = CHAPTERS[currentIndex];
  const prevChapter = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;

  return (
    <>
      {/* Desktop Vertical Chapter Compass */}
      <nav aria-label="Chapter story progress" className="chapter-rail-desktop">
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: '0.65rem 0.45rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
            background: 'rgba(9, 13, 27, 0.78)',
            backdropFilter: 'blur(10px)',
            border: '1px solid var(--border-brass)',
            borderRadius: '999px',
          }}
        >
          {CHAPTERS.map((ch) => {
            const active = ch.id === activeChapterId;
            return (
              <li key={ch.id}>
                <a
                  href={`#${ch.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onJump(ch.id);
                  }}
                  aria-label={`${ch.code}: ${ch.title}`}
                  aria-current={active ? 'step' : undefined}
                  title={`${ch.code} — ${ch.title}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    color: active ? 'var(--bg-void)' : 'var(--text-secondary)',
                    background: active ? 'var(--accent-gold)' : 'transparent',
                    border: active
                      ? '1px solid var(--accent-gold-bright)'
                      : '1px solid rgba(192, 202, 226, 0.22)',
                    transition: 'all 180ms ease',
                  }}
                >
                  {ch.index}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Compact Bottom Story Bar */}
      <nav aria-label="Chapter quick stepper" className="chapter-rail-mobile">
        <button
          type="button"
          disabled={!prevChapter}
          onClick={() => prevChapter && onJump(prevChapter.id)}
          aria-label={prevChapter ? `Previous: ${prevChapter.title}` : 'At first chapter'}
          className="btn-prism btn-prism--ghost"
          style={{ minHeight: '38px', padding: '0.35rem 0.6rem', fontSize: '0.78rem' }}
        >
          <ChevronLeft size={15} aria-hidden="true" />
          Back
        </button>

        <div style={{ textAlign: 'center', minWidth: 0 }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              color: 'var(--accent-gold)',
              letterSpacing: '0.08em',
            }}
          >
            {current.code} / 0{CHAPTERS.length}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.8rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {current.shortTitle}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {currentIndex < 3 && (
            <button
              type="button"
              onClick={() => onJump('prizes')}
              aria-label="Skip story to Prizes"
              className="btn-prism btn-prism--ghost"
              style={{ minHeight: '38px', padding: '0.35rem 0.55rem', fontSize: '0.75rem' }}
            >
              <FastForward size={14} aria-hidden="true" />
              Skip
            </button>
          )}
          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => nextChapter && onJump(nextChapter.id)}
            aria-label={nextChapter ? `Next: ${nextChapter.title}` : 'At final chapter'}
            className="btn-prism btn-prism--cyan"
            style={{ minHeight: '38px', padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
          >
            Next
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </nav>

      <style>{`
        .chapter-rail-desktop {
          display: none;
        }
        .chapter-rail-mobile {
          position: fixed;
          bottom: 0.75rem;
          left: 0.75rem;
          right: 0.75rem;
          z-index: var(--z-rail);
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.65rem;
          background: rgba(9, 13, 27, 0.92);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-brass);
          border-radius: 10px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);
        }
        @media (min-width: 1120px) {
          .chapter-rail-mobile {
            display: none;
          }
          .chapter-rail-desktop {
            display: block;
            position: fixed;
            right: 1.15rem;
            top: 50%;
            transform: translateY(-50%);
            z-index: var(--z-rail);
          }
        }
      `}</style>
    </>
  );
}
