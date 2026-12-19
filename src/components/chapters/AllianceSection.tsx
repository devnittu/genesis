import React from 'react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { SPONSOR_PLACEHOLDERS } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface AllianceSectionProps {
  overridePose?: SenaPose | null;
  enquirySlot?: React.ReactNode;
}

export function AllianceSection({ overridePose, enquirySlot }: AllianceSectionProps) {
  const chapter = CHAPTERS[6];

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText="Sponsors & Partnerships"
      badgeVariant="placeholder"
      flipDivider={true}
    >
      <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '62ch' }}>
        <div className="washi-sheet" style={{ padding: '1.2rem 1.35rem' }}>
          <div className="chapter-code" style={{ fontSize: '0.72rem', marginBottom: '0.45rem' }}>
            Patronage Seats
          </div>
          {SPONSOR_PLACEHOLDERS.map((tier) => (
            <div
              key={tier.id}
              className="ledger-row"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
                  {tier.tierName}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{tier.note}</div>
              </div>
              <span className="hanko-seal hanko-seal--placeholder">{tier.statusLabel}</span>
            </div>
          ))}
        </div>

        {enquirySlot ?? null}
      </div>
    </StoryChapterShell>
  );
}
