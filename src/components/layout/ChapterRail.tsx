import { ChevronLeft, ChevronRight, FastForward } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';

const KANJI_NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];

interface ChapterRailProps {
  activeChapterId: string;
  onJump: (chapterId: string) => void;
}

/**
 * Restrained vertical Japanese numeral compass on desktop + compact mobile stepper.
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
      <nav aria-label="Chapter story progress" className="chapter-rail-desktop">
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: '0.55rem 0.4rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
            background: 'rgba(11, 10, 14, 0.78)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--border-wood)',
            borderRadius: '3px',
          }}
        >
          {CHAPTERS.map((ch, idx) => {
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
                  title={`${ch.kanjiSeal} — ${ch.title}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    borderRadius: '2px',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: active ? '#fdfaf5' : 'var(--text-secondary)',
                    background: active ? 'var(--accent-vermilion)' : 'transparent',
                    border: active
                      ? '1px solid rgba(255, 215, 204, 0.5)'
                      : '1px solid rgba(243, 237, 225, 0.14)',
                    transition: 'all 180ms ease',
                  }}
                >
                  {KANJI_NUMERALS[idx] ?? ch.index}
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
          className="btn-anime btn-anime--ghost"
          style={{ minHeight: '38px', padding: '0.35rem 0.6rem', fontSize: '0.78rem' }}
        >
          <ChevronLeft size={15} aria-hidden="true" />
          Back
        </button>

        <div style={{ textAlign: 'center', minWidth: 0 }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.68rem',
              color: 'var(--accent-gold)',
              letterSpacing: '0.08em',
            }}
          >
            {current.kanjiSeal}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.82rem',
              fontWeight: 700,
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
              className="btn-anime btn-anime--ghost"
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
            className="btn-anime btn-anime--gold"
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
          background: rgba(11, 10, 14, 0.92);
          backdrop-filter: blur(10px);
          border: 1px solid var(--border-wood);
          border-radius: 3px;
        }
        @media (min-width: 1180px) {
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
