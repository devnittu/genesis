import { BookOpen, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { staggerContainerVariants, staggerItemVariants } from '../../controllers/motionTokens';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { CODEX_RULES } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface CodexSectionProps {
  overridePose?: SenaPose | null;
}

export function CodexSection({ overridePose }: CodexSectionProps) {
  const chapter = CHAPTERS[4];
  const { reducedMotion } = useMotionPreferences();

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText="Guidelines — Organiser To Confirm"
      badgeVariant="placeholder"
      flipDivider={true}
    >
      <motion.div
        variants={staggerContainerVariants}
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
        style={{ display: 'grid', gap: '0.95rem' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
            gap: '0.95rem',
          }}
        >
          {CODEX_RULES.map((rule) => (
            <motion.article
              key={rule.id}
              variants={staggerItemVariants}
              className="loom-panel"
              style={{ padding: '1.15rem' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.55rem',
                }}
              >
                <span className="chapter-code" style={{ fontSize: '0.7rem' }}>
                  {rule.category}
                </span>
                <BookOpen size={16} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
              </div>

              <h3
                style={{
                  margin: '0 0 0.45rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem',
                  color: 'var(--text-primary)',
                }}
              >
                {rule.title}
              </h3>

              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {rule.detail}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Scope Honesty Note */}
        <motion.div
          variants={staggerItemVariants}
          className="loom-panel"
          style={{
            padding: '1rem 1.15rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            borderColor: 'rgba(192, 202, 226, 0.25)',
          }}
        >
          <ShieldAlert
            size={19}
            style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '0.15rem' }}
            aria-hidden="true"
          />
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>V1 Event Scope Notice:</strong> Live
            team dashboards, round timers, problem statement release portals, PPT submission,
            organiser/jury portals, and QR check-in belong to future platform releases and are not
            simulated as live in this build.
          </p>
        </motion.div>
      </motion.div>
    </StoryChapterShell>
  );
}
