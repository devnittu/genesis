import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { CODEX_RULES } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface CodexSectionProps {
  overridePose?: SenaPose | null;
}

export function CodexSection({ overridePose }: CodexSectionProps) {
  const chapter = CHAPTERS[4];

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText="Guidelines — Organiser To Confirm"
      badgeVariant="placeholder"
      flipDivider={true}
    >
      <div className="washi-sheet" style={{ padding: '1.35rem 1.45rem', maxWidth: '60ch' }}>
        {CODEX_RULES.map((rule) => (
          <article key={rule.id} className="ledger-row">
            <div className="chapter-code" style={{ fontSize: '0.7rem', marginBottom: '0.18rem' }}>
              {rule.category}
            </div>
            <h3
              style={{
                margin: '0 0 0.28rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.06rem',
                color: 'var(--text-primary)',
              }}
            >
              {rule.title}
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {rule.detail}
            </p>
          </article>
        ))}

        <p
          style={{
            margin: '1rem 0 0',
            fontSize: '0.84rem',
            color: 'var(--text-muted)',
          }}
        >
          <strong style={{ color: 'var(--text-secondary)' }}>V1 Scope Note:</strong> Team
          dashboards, live round timers, problem release portals, PPT submission, organiser/jury
          portals, and QR check-in belong to future releases beyond V1.
        </p>
      </div>
    </StoryChapterShell>
  );
}
