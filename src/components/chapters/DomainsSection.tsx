import { useState } from 'react';
import { Globe, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import { staggerContainerVariants, staggerItemVariants } from '../../controllers/motionTokens';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { HACKATHON_DOMAINS } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface DomainsSectionProps {
  overridePose?: SenaPose | null;
}

export function DomainsSection({ overridePose }: DomainsSectionProps) {
  const chapter = CHAPTERS[2];
  const { reducedMotion } = useMotionPreferences();
  const { playChime } = useSoundFx();
  const [selectedId, setSelectedId] = useState<string>(HACKATHON_DOMAINS[0].id);

  const selected = HACKATHON_DOMAINS.find((d) => d.id === selectedId) ?? HACKATHON_DOMAINS[0];

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      backdropImage={chapter.sceneImage}
      backdropOpacity={0.18}
      badgeText="Organiser To Confirm"
      badgeVariant="placeholder"
      flipDivider={true}
    >
      <div style={{ display: 'grid', gap: '1.15rem' }}>
        {/* Active Island Focus Inspector */}
        <div
          className="loom-panel"
          style={{
            padding: '1.2rem',
            borderColor: 'var(--border-cyan)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.55rem',
            }}
          >
            <span className="chapter-code">
              {selected.code} // {selected.inWorldIsland}
            </span>
            {selected.isPlaceholder && (
              <span className="hanko-seal hanko-seal--placeholder">[ORGANISER TO CONFIRM]</span>
            )}
          </div>
          <h3
            style={{
              margin: '0 0 0.45rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              color: 'var(--text-primary)',
            }}
          >
            {selected.officialTitle}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
            {selected.description}
          </p>
        </div>

        {/* All 4 Domain Islands — always visible & scannable, clickable for inspection */}
        <motion.div
          variants={staggerContainerVariants}
          initial={reducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))',
            gap: '0.85rem',
          }}
        >
          {HACKATHON_DOMAINS.map((domain) => {
            const isSelected = domain.id === selected.id;
            return (
              <motion.div key={domain.id} variants={staggerItemVariants} style={{ minWidth: 0 }}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(domain.id);
                    playChime(740);
                  }}
                  aria-pressed={isSelected}
                  className="loom-panel"
                  style={{
                    width: '100%',
                    height: '100%',
                    textAlign: 'left',
                    padding: '1rem',
                    cursor: 'pointer',
                    background: isSelected
                      ? 'rgba(56, 226, 212, 0.11)'
                      : 'var(--surface-glass)',
                    borderColor: isSelected ? 'var(--accent-cyan)' : 'var(--border-brass)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <span className="chapter-code" style={{ fontSize: '0.7rem' }}>
                      {domain.code}
                    </span>
                    {isSelected ? (
                      <Globe size={16} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                    ) : (
                      <Layers size={16} style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {domain.inWorldIsland}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {domain.officialTitle}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {domain.description}
                  </p>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </StoryChapterShell>
  );
}
