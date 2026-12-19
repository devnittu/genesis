import { ArrowRight } from 'lucide-react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface CallingSectionProps {
  overridePose?: SenaPose | null;
  onJump: (chapterId: string) => void;
}

const PATHWAYS = [
  {
    numeral: '一',
    title: 'Explore the Four Track Alcoves',
    detail: 'Survey the problem domains waiting in the Shrine Gallery.',
    target: 'domains',
  },
  {
    numeral: '二',
    title: 'Inspect the ₹60,000 Treasury Altar',
    detail: 'Review confirmed first, second, third, and special craft honors.',
    target: 'prizes',
  },
  {
    numeral: '三',
    title: 'Read the Castle Codex',
    detail: 'Check transparent rules and clearly marked organiser placeholders.',
    target: 'codex',
  },
];

export function CallingSection({ overridePose, onJump }: CallingSectionProps) {
  const chapter = CHAPTERS[1];

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText="Official Brief"
      badgeVariant="story"
      reverseLayout={true}
    >
      <div className="washi-sheet" style={{ padding: '1.35rem 1.45rem', maxWidth: '58ch' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(155px, 100%), 1fr))',
            gap: '0.85rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <div className="chapter-code" style={{ fontSize: '0.7rem' }}>
              Hackathon
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.08rem' }}>
              {EVENT_INFO.displayTitle}
            </div>
          </div>
          <div>
            <div className="chapter-code" style={{ fontSize: '0.7rem' }}>
              Prize Pool
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.08rem',
                color: 'var(--accent-gold-bright)',
              }}
            >
              {EVENT_INFO.prizePoolFormatted}
            </div>
          </div>
          <div>
            <div className="chapter-code" style={{ fontSize: '0.7rem' }}>
              Timeline &amp; Signup
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>COMING SOON</div>
          </div>
        </div>

        <div>
          {PATHWAYS.map((p) => (
            <div
              key={p.numeral}
              className="ledger-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.85rem',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.02rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span style={{ color: 'var(--accent-vermilion)', marginRight: '0.5rem' }}>
                    {p.numeral}.
                  </span>
                  {p.title}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{p.detail}</div>
              </div>
              <button
                type="button"
                onClick={() => onJump(p.target)}
                aria-label={`Open ${p.title}`}
                className="btn-anime btn-anime--ghost"
                style={{ minHeight: '36px', padding: '0.3rem 0.65rem', flexShrink: 0 }}
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </StoryChapterShell>
  );
}
