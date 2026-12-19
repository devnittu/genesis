import { Handshake, Lock, RotateCcw } from 'lucide-react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface FinaleSectionProps {
  overridePose?: SenaPose | null;
  onJump: (chapterId: string) => void;
}

export function FinaleSection({ overridePose, onJump }: FinaleSectionProps) {
  const chapter = CHAPTERS[8];

  return (
    <>
      <StoryChapterShell
        chapter={chapter}
        overridePose={overridePose}
        backdropImage={chapter.sceneImage}
        backdropOpacity={0.32}
        badgeText={`Registration: ${EVENT_INFO.status.registration}`}
        badgeVariant="coming-soon"
        flipDivider={true}
      >
        <div className="washi-sheet" style={{ padding: '1.5rem', maxWidth: '58ch' }}>
          <div className="chapter-code" style={{ marginBottom: '0.35rem', fontSize: '0.74rem' }}>
            Final Gate · {EVENT_INFO.name}
          </div>

          <h3
            style={{
              margin: '0 0 0.65rem',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.45rem, 2.8vw, 2rem)',
              lineHeight: 1.2,
            }}
          >
            Registration Portal:{' '}
            <span style={{ color: 'var(--accent-gold-bright)' }}>COMING SOON</span>
          </h3>

          <p style={{ margin: '0 0 1.3rem', color: 'var(--text-secondary)', maxWidth: '52ch' }}>
            The Dawn Keep bridge stands ready for the official organiser announcement. When
            registration opens, teams will gather to build across Genesis for the{' '}
            <strong style={{ color: 'var(--accent-gold-bright)' }}>
              {EVENT_INFO.prizePoolFormatted}
            </strong>{' '}
            prize pool.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="btn-anime btn-anime--primary"
              title="Registration will open once organisers announce official dates"
            >
              <Lock size={16} aria-hidden="true" />
              Registration Coming Soon
            </button>

            <button
              type="button"
              onClick={() => onJump('alliance')}
              className="btn-anime btn-anime--gold"
            >
              <Handshake size={16} aria-hidden="true" />
              Partner / Sponsor Enquiry
            </button>

            <button
              type="button"
              onClick={() => onJump('prologue')}
              className="btn-anime btn-anime--ghost"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Return to Gate
            </button>
          </div>
        </div>
      </StoryChapterShell>

      <footer
        style={{
          borderTop: '1px solid rgba(212, 166, 90, 0.2)',
          background: 'rgba(10, 9, 13, 0.94)',
          paddingBlock: '2rem 4.75rem',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.84rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            <strong
              style={{
                fontFamily: 'var(--font-crest)',
                color: 'var(--text-primary)',
                letterSpacing: '0.1em',
              }}
            >
              {EVENT_INFO.name}
            </strong>{' '}
            · Prize Pool: {EVENT_INFO.prizePoolFormatted} · Contact:{' '}
            {EVENT_INFO.status.contactEmail}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem' }}>
            Timeline &amp; Registration: COMING SOON
          </div>
        </div>
      </footer>
    </>
  );
}
