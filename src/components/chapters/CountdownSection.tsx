import { Bell } from 'lucide-react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface CountdownSectionProps {
  overridePose?: SenaPose | null;
}

const MILESTONE_SLOTS = [
  { phase: 'Phase I', label: 'Registration Window', status: 'COMING SOON' },
  { phase: 'Phase II', label: 'Inauguration & Track Release', status: 'COMING SOON' },
  { phase: 'Phase III', label: 'Build & Mentorship Sprint', status: 'COMING SOON' },
  { phase: 'Phase IV', label: 'Final Jury Demo & ₹60,000 Awards', status: 'COMING SOON' },
];

export function CountdownSection({ overridePose }: CountdownSectionProps) {
  const chapter = CHAPTERS[5];

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText={`Timeline: ${EVENT_INFO.status.timeline}`}
      badgeVariant="coming-soon"
      reverseLayout={true}
    >
      <div className="washi-sheet" style={{ padding: '1.35rem 1.45rem', maxWidth: '58ch' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-wood)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <Bell size={22} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} aria-hidden="true" />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: 'var(--accent-gold-bright)',
                }}
              >
                TIMELINE COMING SOON
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {EVENT_INFO.status.dates} · {EVENT_INFO.status.venue}
              </div>
            </div>
          </div>

          <div
            aria-label="Chronometer unscheduled"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              letterSpacing: '0.18em',
              color: 'var(--text-muted)',
              padding: '0.4rem 0.75rem',
              border: '1px dashed var(--border-subtle)',
            }}
          >
            --D : --H : --M
          </div>
        </div>

        <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {MILESTONE_SLOTS.map((slot) => (
            <li
              key={slot.phase}
              className="ledger-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div className="chapter-code" style={{ fontSize: '0.7rem' }}>
                  {slot.phase}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
                  {slot.label}
                </div>
              </div>
              <span className="hanko-seal hanko-seal--coming-soon">{slot.status}</span>
            </li>
          ))}
        </ol>
      </div>
    </StoryChapterShell>
  );
}
