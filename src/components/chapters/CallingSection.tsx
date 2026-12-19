import { Compass, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { staggerContainerVariants, staggerItemVariants } from '../../controllers/motionTokens';
import { CHAPTERS } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import type { SenaPose } from '../../data/chapters';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface CallingSectionProps {
  overridePose?: SenaPose | null;
  onJump: (chapterId: string) => void;
}

const PILLARS = [
  {
    code: '01 // EXPLORE',
    title: 'Worlds of Innovation',
    desc: 'Survey the hackathon domains crafted as floating islands across The First Loom.',
    target: 'domains',
    Icon: Compass,
  },
  {
    code: '02 // FORGE',
    title: '₹60,000 Prize Vault',
    desc: 'Compete across three zenith placements and two dedicated special craft awards.',
    target: 'prizes',
    Icon: Trophy,
  },
  {
    code: '03 // ALIGN',
    title: 'Transparent Codex',
    desc: 'All confirmed event facts stay visible up front—unconfirmed rules remain openly marked.',
    target: 'codex',
    Icon: ShieldCheck,
  },
];

export function CallingSection({ overridePose, onJump }: CallingSectionProps) {
  const chapter = CHAPTERS[1];
  const { reducedMotion } = useMotionPreferences();

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      badgeText="Orientation"
      badgeVariant="story"
      reverseLayout={true}
    >
      <motion.div
        variants={staggerContainerVariants}
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        style={{ display: 'grid', gap: '1.1rem' }}
      >
        {/* Organiser Truth Snapshot */}
        <motion.div
          variants={staggerItemVariants}
          className="loom-panel"
          style={{ padding: '1.2rem' }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.85rem',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.05rem',
                color: 'var(--text-primary)',
              }}
            >
              Genesis Brief — What Is Confirmed Today
            </span>
            <span className="hanko-seal hanko-seal--confirmed">Official Summary</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(175px, 100%), 1fr))',
              gap: '0.85rem',
            }}
          >
            <div>
              <div className="chapter-code" style={{ fontSize: '0.68rem' }}>
                Hackathon Name
              </div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                {EVENT_INFO.displayTitle}
              </div>
            </div>
            <div>
              <div className="chapter-code" style={{ fontSize: '0.68rem' }}>
                Total Prize Pool
              </div>
              <div style={{ fontWeight: 700, color: 'var(--accent-gold-bright)' }}>
                {EVENT_INFO.prizePoolFormatted} (Confirmed)
              </div>
            </div>
            <div>
              <div className="chapter-code" style={{ fontSize: '0.68rem' }}>
                Timeline &amp; Registration
              </div>
              <div style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>COMING SOON</div>
            </div>
            <div>
              <div className="chapter-code" style={{ fontSize: '0.68rem' }}>
                Dates &amp; Venue
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                [ORGANISER TO CONFIRM]
              </div>
            </div>
          </div>
        </motion.div>

        {/* Three Story Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
            gap: '0.9rem',
          }}
        >
          {PILLARS.map(({ code, title, desc, target, Icon }) => (
            <motion.article
              key={code}
              variants={staggerItemVariants}
              className="loom-panel"
              style={{
                padding: '1.1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.55rem',
                  }}
                >
                  <span className="chapter-code" style={{ fontSize: '0.7rem' }}>
                    {code}
                  </span>
                  <Icon size={18} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                </div>
                <h3
                  style={{
                    margin: '0 0 0.4rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onJump(target)}
                className="btn-prism btn-prism--ghost"
                style={{ minHeight: '38px', fontSize: '0.82rem', width: '100%' }}
              >
                <Sparkles size={14} aria-hidden="true" />
                Open Chapter
              </button>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </StoryChapterShell>
  );
}
