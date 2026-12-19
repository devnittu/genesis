import { Clock3 } from 'lucide-react';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface CountdownSectionProps {
  overridePose?: SenaPose | null;
}

const MILESTONE_SLOTS = [
  { phase: 'Phase I // Opening', label: 'Registration Window', status: 'COMING SOON' },
  { phase: 'Phase II // Ignition', label: 'Inauguration & Track Reveal', status: 'COMING SOON' },
  { phase: 'Phase III // Sprint', label: 'Build & Mentorship Checkpoint', status: 'COMING SOON' },
  { phase: 'Phase IV // Zenith', label: 'Final Jury Demo & ₹60,000 Awards', status: 'COMING SOON' },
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
      <div style={{ display: 'grid', gap: '1.1rem' }}>
        {/* Halted Celestial Chronometer */}
        <div
          className="loom-panel"
          style={{
            padding: '1.35rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            borderColor: 'var(--border-cyan)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              aria-hidden="true"
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                border: '1px solid var(--border-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(56, 226, 212, 0.08)',
                color: 'var(--accent-cyan)',
                flexShrink: 0,
              }}
            >
              <Clock3 size={24} />
            </div>
            <div>
              <div className="chapter-code">CELESTIAL CHRONOMETER // STANDBY</div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: 'var(--accent-cyan)',
                }}
              >
                TIMELINE COMING SOON
              </div>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {EVENT_INFO.status.dates} — {EVENT_INFO.status.venue}
              </p>
            </div>
          </div>

          <div
            aria-label="Chronometer unscheduled"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.15rem',
              letterSpacing: '0.18em',
              color: 'var(--text-muted)',
              padding: '0.55rem 0.9rem',
              borderRadius: '6px',
              border: '1px dashed var(--border-subtle)',
            }}
          >
            --D : --H : --M
          </div>
        </div>

        {/* Upcoming Schedule Slots */}
        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
            gap: '0.85rem',
          }}
        >
          {MILESTONE_SLOTS.map((slot) => (
            <li key={slot.phase} className="loom-panel" style={{ padding: '1rem' }}>
              <div className="chapter-code" style={{ fontSize: '0.68rem', marginBottom: '0.35rem' }}>
                {slot.phase}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  marginBottom: '0.55rem',
                }}
              >
                {slot.label}
              </div>
              <span className="hanko-seal hanko-seal--coming-soon">{slot.status}</span>
            </li>
          ))}
        </ol>
      </div>
    </StoryChapterShell>
  );
}
