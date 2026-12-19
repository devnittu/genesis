import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { ARCHIVE_FAQS } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface ArchiveSectionProps {
  overridePose?: SenaPose | null;
}

export function ArchiveSection({ overridePose }: ArchiveSectionProps) {
  const chapter = CHAPTERS[7];
  const { reducedMotion } = useMotionPreferences();
  const { playChime } = useSoundFx();
  const [openId, setOpenId] = useState<string | null>(ARCHIVE_FAQS[0].id);

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText="FAQ Archive"
      badgeVariant="story"
      reverseLayout={true}
    >
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {ARCHIVE_FAQS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          return (
            <div key={item.id} className="loom-panel" style={{ overflow: 'hidden' }}>
              <h3 style={{ margin: 0 }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    setOpenId(isOpen ? null : item.id);
                    playChime(523.25);
                  }}
                  style={{
                    width: '100%',
                    padding: '1rem 1.15rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    textAlign: 'left',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.02rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                    <span>{item.question}</span>
                    {item.isPlaceholder && (
                      <span className="hanko-seal hanko-seal--placeholder">Organiser TBD</span>
                    )}
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    style={{
                      flexShrink: 0,
                      color: 'var(--accent-gold)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 200ms ease',
                    }}
                  />
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: reducedMotion ? 0.1 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        padding: '0 1.15rem 1.05rem',
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '0.85rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                      }}
                    >
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </StoryChapterShell>
  );
}
