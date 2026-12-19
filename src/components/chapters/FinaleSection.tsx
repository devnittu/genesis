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
        backdropOpacity={0.34}
        badgeText={`Registration: ${EVENT_INFO.status.registration}`}
        badgeVariant="coming-soon"
        flipDivider={true}
      >
        <div
          className="loom-panel"
          style={{
            padding: '1.5rem',
            borderColor: 'var(--border-brass-strong)',
            background:
              'linear-gradient(145deg, rgba(14, 21, 42, 0.92) 0%, rgba(10, 14, 28, 0.88) 100%)',
          }}
        >
          <div className="chapter-code" style={{ marginBottom: '0.4rem' }}>
            FINAL GATE // {EVENT_INFO.name}
          </div>

          <h3
            style={{
              margin: '0 0 0.65rem',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.4rem, 2.8vw, 2rem)',
              lineHeight: 1.2,
            }}
          >
            Registration Portal: <span style={{ color: 'var(--accent-cyan)' }}>COMING SOON</span>
          </h3>

          <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)', maxWidth: '56ch' }}>
            The Horizon Sky-Bridge is anchored and waiting for the official organiser launch seal.
            When registration opens, teams will gather here to build across Genesis for the{' '}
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
              className="btn-prism btn-prism--primary"
              title="Registration will open once organisers announce official dates"
            >
              <Lock size={16} aria-hidden="true" />
              Registration Coming Soon
            </button>

            <button
              type="button"
              onClick={() => onJump('alliance')}
              className="btn-prism btn-prism--cyan"
            >
              <Handshake size={16} aria-hidden="true" />
              Partner / Sponsor Enquiry
            </button>

            <button
              type="button"
              onClick={() => onJump('prologue')}
              className="btn-prism btn-prism--ghost"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Replay Story
            </button>
          </div>
        </div>
      </StoryChapterShell>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(245, 184, 90, 0.2)',
          background: '#05070e',
          paddingBlock: '2.25rem 4.75rem',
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
                letterSpacing: '0.08em',
              }}
            >
              {EVENT_INFO.name}
            </strong>{' '}
            — {EVENT_INFO.worldSubtitle} • Prize Pool: {EVENT_INFO.prizePoolFormatted} • Contact:{' '}
            {EVENT_INFO.status.contactEmail}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
            ORIGINAL ANIME WORLD // TIMELINE &amp; REGISTRATION: COMING SOON
          </div>
        </div>
      </footer>
    </>
  );
}
