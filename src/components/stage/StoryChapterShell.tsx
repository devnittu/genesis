import React from 'react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { panelRevealVariants } from '../../controllers/motionTokens';
import type { ChapterMeta, SenaPose } from '../../data/chapters';
import { KintsugiDivider } from './KintsugiDivider';
import { SenaCharacter } from './SenaCharacter';

interface StoryChapterShellProps {
  chapter: ChapterMeta;
  overridePose?: SenaPose | null;
  backdropImage?: string;
  backdropOpacity?: number;
  badgeText?: string;
  badgeVariant?: 'confirmed' | 'coming-soon' | 'placeholder' | 'story';
  reverseLayout?: boolean;
  flipDivider?: boolean;
  children: React.ReactNode;
}

/**
 * Spacious Japanese castle chamber frame:
 * - Preserves unobstructed open 3D castle scenery across the room
 * - Places Sena directly inside the castle chamber (no artificial box wrapping her!)
 * - Clean Shippori Mincho typography & flat sumi-ink editorial sheets
 */
export function StoryChapterShell({
  chapter,
  overridePose = null,
  backdropImage,
  backdropOpacity = 0.24,
  badgeText,
  badgeVariant = 'story',
  reverseLayout = false,
  flipDivider = false,
  children,
}: StoryChapterShellProps) {
  const { reducedMotion, citadel3dEnabled } = useMotionPreferences();
  const activePose = overridePose ?? chapter.senaPose;
  const headingId = `${chapter.id}-heading`;

  return (
    <section
      id={chapter.id}
      aria-labelledby={headingId}
      className="chapter-section"
      style={{ position: 'relative' }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
        <KintsugiDivider flip={flipDivider} />
      </div>

      {!citadel3dEnabled && backdropImage && (
        <>
          <div
            className="scene-backdrop-gsap"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '-5% 0',
              backgroundImage: `url(${backdropImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              opacity: backdropOpacity,
              zIndex: 'var(--z-backdrop)',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(11, 10, 14, 0.92) 0%, rgba(11, 10, 14, 0.72) 50%, rgba(11, 10, 14, 0.94) 100%)',
              zIndex: 1,
            }}
          />
        </>
      )}

      {/* Gentle Sumi Readability Wash ONLY behind text column, leaving Castle Room open */}
      {citadel3dEnabled && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: reverseLayout
              ? 'linear-gradient(270deg, rgba(10, 9, 13, 0.68) 0%, rgba(10, 9, 13, 0.22) 56%, rgba(10, 9, 13, 0.04) 100%)'
              : 'linear-gradient(90deg, rgba(10, 9, 13, 0.68) 0%, rgba(10, 9, 13, 0.22) 56%, rgba(10, 9, 13, 0.04) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}

      <div
        className="container"
        style={{ position: 'relative', zIndex: 'var(--z-content)' }}
      >
        <div className={`chapter-stage-grid ${reverseLayout ? 'chapter-stage-grid--reverse' : ''}`}>
          {/* Primary Content Folio */}
          <div className="chapter-stage-main">
            <motion.div
              variants={panelRevealVariants}
              initial={reducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              style={{ marginBottom: '1.35rem' }}
            >
              <div className="chapter-eyebrow">
                <span className="chapter-kanji">{chapter.kanjiSeal}</span>
                <span className="chapter-code">
                  {chapter.code} · {chapter.location}
                </span>
                {badgeText && (
                  <span className={`hanko-seal hanko-seal--${badgeVariant}`}>{badgeText}</span>
                )}
              </div>

              <h2 id={headingId} className="chapter-heading">
                {chapter.title}
              </h2>

              <p
                style={{
                  margin: 0,
                  paddingLeft: '0.9rem',
                  borderLeft: '2px solid var(--accent-vermilion)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.96rem',
                  maxWidth: '58ch',
                  textShadow: '0 2px 12px rgba(0,0,0,0.65)',
                }}
              >
                <strong style={{ color: 'var(--accent-gold-bright)', fontFamily: 'var(--font-display)' }}>
                  Sena:
                </strong>{' '}
                “{chapter.senaDialogue}”
              </p>
            </motion.div>

            {children}
          </div>

          {/* Unboxed Sena Mizuki Standing Naturally Inside the Castle Chamber */}
          <aside aria-label={`Sena Mizuki in ${chapter.location}`} className="chapter-stage-aside">
            <SenaCharacter
              pose={activePose}
              height="clamp(270px, 46vh, 470px)"
              enableParallax={false}
              eager={false}
            />
          </aside>
        </div>
      </div>

      <style>{`
        .chapter-stage-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1.75rem;
          align-items: center;
        }
        .chapter-stage-main,
        .chapter-stage-aside {
          min-width: 0;
          width: 100%;
        }
        @media (min-width: 980px) {
          .chapter-stage-grid {
            grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.68fr);
            gap: 2.5rem;
          }
          .chapter-stage-grid--reverse {
            grid-template-columns: minmax(0, 0.68fr) minmax(0, 1.32fr);
          }
          .chapter-stage-grid--reverse .chapter-stage-aside {
            order: -1;
          }
          .chapter-stage-aside {
            position: sticky;
            top: calc(var(--header-height) + 2rem);
          }
        }
      `}</style>
    </section>
  );
}
