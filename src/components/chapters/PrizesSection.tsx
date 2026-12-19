import { useState } from 'react';
import { Award, Crown, HeartHandshake, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import { staggerContainerVariants, staggerItemVariants } from '../../controllers/motionTokens';
import { CHAPTERS, type SenaPose } from '../../data/chapters';
import { EVENT_INFO, PRIZE_TIERS } from '../../data/eventData';
import { StoryChapterShell } from '../stage/StoryChapterShell';

interface PrizesSectionProps {
  overridePose?: SenaPose | null;
}

export function PrizesSection({ overridePose }: PrizesSectionProps) {
  const chapter = CHAPTERS[3];
  const { reducedMotion } = useMotionPreferences();
  const { playChime } = useSoundFx();
  const [previewAward2, setPreviewAward2] = useState<'Best UI/UX' | 'Best Open Innovation'>(
    'Best UI/UX'
  );

  const mainPodium = PRIZE_TIERS.slice(0, 3);
  const specialAwards = PRIZE_TIERS.slice(3);

  return (
    <StoryChapterShell
      chapter={chapter}
      overridePose={overridePose}
      backdropImage={chapter.sceneImage}
      backdropOpacity={0.32}
      badgeText={`Confirmed Total: ${EVENT_INFO.prizePoolFormatted}`}
      badgeVariant="confirmed"
      reverseLayout={true}
    >
      <motion.div
        variants={staggerContainerVariants}
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
        style={{ display: 'grid', gap: '1.15rem' }}
      >
        {/* Total Prize Banner */}
        <motion.div
          variants={staggerItemVariants}
          className="loom-panel"
          style={{
            padding: '1.25rem',
            borderColor: 'var(--border-brass-strong)',
            background:
              'linear-gradient(135deg, rgba(245, 184, 90, 0.14) 0%, rgba(11, 16, 32, 0.9) 65%)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div>
              <div className="chapter-code">GENESIS // CONFIRMED PRIZE POOL</div>
              <div
                style={{
                  fontFamily: 'var(--font-crest)',
                  fontSize: 'clamp(2.1rem, 4.5vw, 3.2rem)',
                  fontWeight: 800,
                  color: 'var(--accent-gold-bright)',
                  lineHeight: 1.08,
                }}
              >
                {EVENT_INFO.prizePoolFormatted}
              </div>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                color: 'var(--text-secondary)',
              }}
            >
              ₹25,000 + ₹15,000 + ₹10,000 + ₹5,000 + ₹5,000
            </div>
          </div>
        </motion.div>

        {/* Podium 1st / 2nd / 3rd */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(185px, 100%), 1fr))',
            gap: '0.9rem',
          }}
        >
          {mainPodium.map((tier, idx) => (
            <motion.article
              key={tier.id}
              variants={staggerItemVariants}
              className="loom-panel"
              style={{
                padding: '1.15rem',
                borderColor: idx === 0 ? 'var(--accent-gold)' : 'var(--border-brass)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                }}
              >
                <span className="chapter-code" style={{ fontSize: '0.7rem' }}>
                  {tier.rankLabel}
                </span>
                {idx === 0 ? (
                  <Crown size={18} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                ) : (
                  <Award size={17} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                )}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.9rem',
                  fontWeight: 700,
                  color: idx === 0 ? 'var(--accent-gold-bright)' : 'var(--text-primary)',
                  lineHeight: 1.1,
                }}
              >
                {tier.amountFormatted}
              </div>

              <h3
                style={{
                  margin: '0.35rem 0 0.45rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem',
                  color: 'var(--text-primary)',
                }}
              >
                {tier.title}
              </h3>

              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {tier.note}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Two Special Awards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
            gap: '0.9rem',
          }}
        >
          {specialAwards.map((award) => {
            const isConfigurable = award.status === 'configurable';
            return (
              <motion.article
                key={award.id}
                variants={staggerItemVariants}
                className="loom-panel"
                style={{
                  padding: '1.15rem',
                  borderColor: isConfigurable ? 'var(--border-cyan)' : 'var(--border-brass)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.4rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  <span className="chapter-code" style={{ fontSize: '0.7rem' }}>
                    {award.rankLabel}
                  </span>
                  <span
                    className={`hanko-seal ${
                      isConfigurable ? 'hanko-seal--placeholder' : 'hanko-seal--confirmed'
                    }`}
                  >
                    {isConfigurable ? 'Title Not Final' : 'Confirmed Award'}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    marginBottom: '0.35rem',
                  }}
                >
                  {isConfigurable ? (
                    <Sparkles size={20} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                  ) : (
                    <HeartHandshake
                      size={20}
                      style={{ color: 'var(--accent-gold)' }}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.55rem',
                      fontWeight: 700,
                      color: 'var(--accent-gold-bright)',
                    }}
                  >
                    {award.amountFormatted}
                  </span>
                </div>

                <h3
                  style={{
                    margin: '0 0 0.45rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {isConfigurable
                    ? `${award.title} (Preview: ${previewAward2})`
                    : award.title}
                </h3>

                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {award.note}
                </p>

                {isConfigurable && (
                  <div
                    role="group"
                    aria-label="Preview second special award option"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.45rem',
                      marginTop: '0.85rem',
                    }}
                  >
                    {EVENT_INFO.secondSpecialAwardOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={previewAward2 === opt}
                        onClick={() => {
                          setPreviewAward2(opt);
                          playChime(698.46);
                        }}
                        className={`btn-prism ${
                          previewAward2 === opt ? 'btn-prism--cyan' : 'btn-prism--ghost'
                        }`}
                        style={{ minHeight: '34px', padding: '0.25rem 0.7rem', fontSize: '0.78rem' }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </StoryChapterShell>
  );
}
