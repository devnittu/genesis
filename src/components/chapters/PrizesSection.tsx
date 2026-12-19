import { useState } from 'react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { EVENT_INFO, PRIZE_TIERS } from '../../data/eventData';
import { useSoundFx } from '../../controllers/useSoundFx';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface PrizesSectionProps {
  overridePose?: SenaPose | null;
}

export function PrizesSection({ overridePose }: PrizesSectionProps) {
  const chapter = CHAPTERS[3];
  const { playChime } = useSoundFx();
  const [previewAward2, setPreviewAward2] = useState<'Best UI/UX' | 'Best Open Innovation'>(
    'Best UI/UX'
  );

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      backdropImage={chapter.sceneImage}
      backdropOpacity={0.3}
      badgeText={`Confirmed Total: ${EVENT_INFO.prizePoolFormatted}`}
      badgeVariant="confirmed"
      reverseLayout={true}
    >
      <div className="washi-sheet" style={{ padding: '1.4rem 1.5rem', maxWidth: '60ch' }}>
        {/* Confirmed Grand Total */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '0.6rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-wood-strong)',
          }}
        >
          <div>
            <div className="chapter-code" style={{ fontSize: '0.72rem' }}>
              Confirmed Total Prize Pool
            </div>
            <div
              style={{
                fontFamily: 'var(--font-crest)',
                fontSize: 'clamp(2.2rem, 4.4vw, 3.1rem)',
                fontWeight: 800,
                color: 'var(--accent-gold-bright)',
                lineHeight: 1.08,
              }}
            >
              {EVENT_INFO.prizePoolFormatted}
            </div>
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            ₹25,000 + ₹15,000 + ₹10,000 + ₹5,000 + ₹5,000
          </div>
        </div>

        {/* Clean Tabular Honor Roll */}
        <div>
          {PRIZE_TIERS.map((tier, idx) => {
            const isConfigurable = tier.status === 'configurable';
            return (
              <div key={tier.id} className="ledger-row">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '1.08rem',
                        color: idx === 0 ? 'var(--accent-gold-bright)' : 'var(--text-primary)',
                      }}
                    >
                      {isConfigurable
                        ? `${tier.title} (Preview: ${previewAward2})`
                        : tier.title}
                    </span>
                    {isConfigurable && (
                      <span
                        className="hanko-seal hanko-seal--placeholder"
                        style={{ marginLeft: '0.55rem', fontSize: '0.66rem' }}
                      >
                        Title Not Final
                      </span>
                    )}
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      color: idx === 0 ? 'var(--accent-gold-bright)' : 'var(--text-primary)',
                    }}
                  >
                    {tier.amountFormatted}
                  </span>
                </div>

                <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {tier.note}
                </p>

                {isConfigurable && (
                  <div
                    role="group"
                    aria-label="Preview second special award option"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.45rem',
                      marginTop: '0.65rem',
                    }}
                  >
                    {EVENT_INFO.secondSpecialAwardOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={previewAward2 === opt}
                        onClick={() => {
                          setPreviewAward2(opt);
                          playChime(698.46);
                        }}
                        className={`btn-anime ${
                          previewAward2 === opt ? 'btn-anime--gold' : 'btn-anime--ghost'
                        }`}
                        style={{ minHeight: '32px', padding: '0.2rem 0.65rem', fontSize: '0.76rem' }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </StoryChapterShell>
  );
}
