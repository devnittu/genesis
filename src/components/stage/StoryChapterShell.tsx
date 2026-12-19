import React from 'react';
import { Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { getShotByChapterId } from '../../controllers/citadelShots';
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
 * Reusable narrative chapter shell unifying world aesthetics across Chapters 2–9:
 * - Semantic `<section id={chapter.id}>`
 * - Transparent cinema window revealing the live 3D Infinite Citadel flythrough (or 2D WebP fallback)
 * - Kintsugi gold-cyan seam divider
 * - Concise Sena Mizuki dialogue beat + portrait stage alongside scannable event data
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
  const shot = getShotByChapterId(chapter.id);

  return (
    <section
      id={chapter.id}
      aria-labelledby={headingId}
      className={`chapter-section ${citadel3dEnabled ? '' : 'blueprint-grid-bg'}`}
      style={{ position: 'relative' }}
    >
      <KintsugiDivider flip={flipDivider} />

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
                'linear-gradient(180deg, rgba(7, 10, 20, 0.92) 0%, rgba(7, 10, 20, 0.72) 50%, rgba(7, 10, 20, 0.95) 100%)',
              zIndex: 1,
            }}
          />
        </>
      )}

      {/* Subtle directional readability vignette over live 3D Citadel */}
      {citadel3dEnabled && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: reverseLayout
              ? 'linear-gradient(270deg, rgba(6, 9, 18, 0.62) 0%, rgba(6, 9, 18, 0.25) 60%, rgba(6, 9, 18, 0.14) 100%)'
              : 'linear-gradient(90deg, rgba(6, 9, 18, 0.62) 0%, rgba(6, 9, 18, 0.25) 60%, rgba(6, 9, 18, 0.14) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}

      <div
        className="container"
        style={{ position: 'relative', zIndex: 'var(--z-content)', paddingTop: '1.5rem' }}
      >
        {/* Header Band */}
        <motion.div
          variants={panelRevealVariants}
          initial={reducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          style={{ marginBottom: '2rem' }}
        >
          <div className="chapter-eyebrow">
            <span className="chapter-code">
              {chapter.code} // {chapter.location}
            </span>
            {citadel3dEnabled && (
              <span className="hanko-seal hanko-seal--story" title={shot.shotName}>
                <Camera size={12} aria-hidden="true" />
                {shot.shotCode}
              </span>
            )}
            {badgeText && (
              <span className={`hanko-seal hanko-seal--${badgeVariant}`}>{badgeText}</span>
            )}
          </div>

          <h2 id={headingId} className="chapter-heading">
            {chapter.title}
          </h2>

          {/* Concise Story Dialogue Beat */}
          <div
            className="loom-panel"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.9rem',
              padding: '0.8rem 1.05rem',
              maxWidth: '72ch',
              background: 'rgba(12, 18, 36, 0.76)',
            }}
          >
            <span
              className="hanko-seal hanko-seal--story"
              style={{ borderColor: 'var(--border-cyan)', color: 'var(--accent-cyan)' }}
            >
              Sena
            </span>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              “{chapter.senaDialogue}”
            </p>
          </div>
        </motion.div>

        {/* Two-Column Content + Sena Stage */}
        <div className={`chapter-stage-grid ${reverseLayout ? 'chapter-stage-grid--reverse' : ''}`}>
          <div className="chapter-stage-main">{children}</div>

          <aside aria-label={`Sena Mizuki in ${chapter.location}`} className="chapter-stage-aside">
            <div
              className="loom-panel"
              style={{
                padding: '1rem 0.75rem 0.75rem',
                background:
                  'radial-gradient(circle at 50% 35%, rgba(56, 226, 212, 0.1) 0%, rgba(10, 14, 28, 0.85) 75%)',
              }}
            >
              <SenaCharacter
                pose={activePose}
                height="clamp(250px, 38vh, 380px)"
                enableParallax={false}
                eager={false}
              />
              <div
                style={{
                  marginTop: '0.5rem',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>{chapter.location.toUpperCase()}</span>
                <span style={{ color: 'var(--accent-gold)' }}>POSE: {activePose.toUpperCase()}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .chapter-stage-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1.75rem;
          align-items: start;
        }
        .chapter-stage-main,
        .chapter-stage-aside {
          min-width: 0;
          width: 100%;
        }
        @media (min-width: 980px) {
          .chapter-stage-grid {
            grid-template-columns: minmax(0, 1.38fr) minmax(0, 0.62fr);
            gap: 2.25rem;
          }
          .chapter-stage-grid--reverse {
            grid-template-columns: minmax(0, 0.62fr) minmax(0, 1.38fr);
          }
          .chapter-stage-grid--reverse .chapter-stage-aside {
            order: -1;
          }
          .chapter-stage-aside {
            position: sticky;
            top: calc(var(--header-height) + 1.5rem);
          }
        }
      `}</style>
    </section>
  );
}
