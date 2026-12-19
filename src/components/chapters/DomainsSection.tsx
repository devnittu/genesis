import { useState } from 'react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { HACKATHON_DOMAINS } from '../../data/eventData';
import { useSoundFx } from '../../controllers/useSoundFx';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface DomainsSectionProps {
  overridePose?: SenaPose | null;
}

const KANJI_TRACKS = ['壱', '弐', '参', '肆'];

export function DomainsSection({ overridePose }: DomainsSectionProps) {
  const chapter = CHAPTERS[2];
  const { playChime } = useSoundFx();
  const [selectedId, setSelectedId] = useState<string>(HACKATHON_DOMAINS[0].id);

  const selected = HACKATHON_DOMAINS.find((d) => d.id === selectedId) ?? HACKATHON_DOMAINS[0];

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      backdropImage={chapter.sceneImage}
      backdropOpacity={0.22}
      badgeText="Organiser To Confirm"
      badgeVariant="placeholder"
      flipDivider={true}
    >
      <div className="washi-sheet" style={{ padding: '1.35rem 1.45rem', maxWidth: '60ch' }}>
        {/* Active Alcove Selection Detail */}
        <div
          style={{
            paddingBottom: '1rem',
            marginBottom: '0.85rem',
            borderBottom: '1px solid var(--border-wood)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.35rem',
            }}
          >
            <span className="chapter-code" style={{ fontSize: '0.74rem' }}>
              {selected.inWorldIsland} Shrine
            </span>
            {selected.isPlaceholder && (
              <span className="hanko-seal hanko-seal--placeholder">[ORGANISER TO CONFIRM]</span>
            )}
          </div>
          <h3
            style={{
              margin: '0 0 0.35rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              color: 'var(--text-primary)',
            }}
          >
            {selected.officialTitle}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            {selected.description}
          </p>
        </div>

        {/* Clean Interactive Alcove Index */}
        <div style={{ display: 'grid', gap: '0.45rem' }}>
          {HACKATHON_DOMAINS.map((domain, idx) => {
            const isSelected = domain.id === selected.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => {
                  setSelectedId(domain.id);
                  playChime(740);
                }}
                aria-pressed={isSelected}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  background: isSelected
                    ? 'rgba(201, 64, 56, 0.14)'
                    : 'rgba(243, 237, 225, 0.03)',
                  border: isSelected
                    ? '1px solid rgba(201, 64, 56, 0.65)'
                    : '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span style={{ minWidth: 0 }}>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.72rem',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {KANJI_TRACKS[idx]} · {domain.inWorldIsland}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.98rem',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {domain.officialTitle}
                  </span>
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    color: isSelected ? '#f4b7ae' : 'var(--text-muted)',
                    flexShrink: 0,
                  }}
                >
                  {isSelected ? 'Selected' : 'Inspect'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </StoryChapterShell>
  );
}
