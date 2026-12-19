import React from 'react';
import { Handshake } from 'lucide-react';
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
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {/* Confirmed / Placeholder Sponsor Tier Seats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))',
            gap: '0.85rem',
          }}
        >
          {SPONSOR_PLACEHOLDERS.map((tier) => (
            <article key={tier.id} className="loom-panel" style={{ padding: '1.05rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.45rem',
                }}
              >
                <span className="chapter-code" style={{ fontSize: '0.68rem' }}>
                  {tier.inWorldSeat}
                </span>
                <Handshake size={16} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
              </div>
              <h3
                style={{
                  margin: '0 0 0.35rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.02rem',
                }}
              >
                {tier.tierName}
              </h3>
              <p style={{ margin: '0 0 0.7rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {tier.note}
              </p>
              <span className="hanko-seal hanko-seal--placeholder">{tier.statusLabel}</span>
            </article>
          ))}
        </div>

        {/* Sponsor Enquiry Form Boundary */}
        {enquirySlot ?? (
          <div className="loom-panel" style={{ padding: '1.2rem' }}>
            <div className="chapter-code" style={{ marginBottom: '0.3rem' }}>
              SPONSOR ENQUIRY DESK
            </div>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              Sponsor enquiry module preparing in Phase 7 integration boundary.
            </p>
          </div>
        )}
      </div>
    </StoryChapterShell>
  );
}
