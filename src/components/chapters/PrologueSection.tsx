import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Camera, RotateCcw, Sparkles, Sword } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { getShotByChapterId } from '../../controllers/citadelShots';
import { useSoundFx } from '../../controllers/useSoundFx';
import type { SenaPose } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import { EmberCanvas } from '../stage/EmberCanvas';
import { SenaCharacter } from '../stage/SenaCharacter';
import { SlashVfxOverlay } from '../stage/SlashVfxOverlay';

interface PrologueSectionProps {
  onBeginJourney?: () => void;
  showSliceBadge?: boolean;
  citadel3dActive?: boolean;
  onTrigger3DSlash?: () => void;
}

/**
 * Chapter 01 — Prologue: The First Spark.
 * Opening environment (3D Infinite Loom-Citadel Abyss or 2D Observatory Rim fallback),
 * Sena Mizuki arrival, concise dialogue, one choreographed Prism-Edge sword moment,
 * and accessible event facts/entry.
 */
export function PrologueSection({
  onBeginJourney,
  showSliceBadge = false,
  citadel3dActive = false,
  onTrigger3DSlash,
}: PrologueSectionProps) {
  const { reducedMotion } = useMotionPreferences();
  const { playPrismSlash, playChime } = useSoundFx();
  const shot = getShotByChapterId('prologue');

  const [pose, setPose] = useState<SenaPose>('draw');
  const [slashActive, setSlashActive] = useState(false);
  const [slashCount, setSlashCount] = useState(0);
  const [unveiled, setUnveiled] = useState(false);
  const [beatLabel, setBeatLabel] = useState('Standby — Prism-Edge Ready');

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerSwordMoment = useCallback(() => {
    clearTimers();
    playPrismSlash();

    if (reducedMotion) {
      setPose('welcome');
      setSlashCount((c) => c + 1);
      setSlashActive(true);
      setUnveiled(true);
      setBeatLabel('Horizon Unveiled — Reduced Motion Mode');
      const t = window.setTimeout(() => setSlashActive(false), 500);
      timersRef.current.push(t);
      return;
    }

    // 6-beat action choreography: Anticipation -> Draw -> Slash -> Impact/Particles -> Recovery
    setBeatLabel('01 // Gathering Resonance');
    setPose('draw');
    setSlashActive(false);

    const t1 = window.setTimeout(() => {
      setBeatLabel('02 // Prism-Edge Arc');
      setPose('slash');
      setSlashCount((c) => c + 1);
      setSlashActive(true);
      onTrigger3DSlash?.();
    }, 240);

    const t2 = window.setTimeout(() => {
      setBeatLabel('03 // Horizon Unveiled');
      setUnveiled(true);
    }, 520);

    const t3 = window.setTimeout(() => {
      setSlashActive(false);
    }, 920);

    const t4 = window.setTimeout(() => {
      setPose('welcome');
      setBeatLabel('04 // Sanctuary Open');
    }, 1350);

    timersRef.current.push(t1, t2, t3, t4);
  }, [clearTimers, onTrigger3DSlash, playPrismSlash, reducedMotion]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  return (
    <section
      id="prologue"
      aria-labelledby="prologue-title"
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - var(--header-height))',
        display: 'flex',
        alignItems: 'center',
        paddingBlock: 'clamp(2.25rem, 5vw, 4.5rem)',
        overflow: 'hidden',
      }}
    >
      {/* 2D Fallback Backdrop (shown only when 3D Citadel is turned off or WebGL unavailable) */}
      {!citadel3dActive && (
        <div
          className="scene-backdrop-gsap"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-6% 0',
            backgroundImage: 'url(/assets/scenes/observatory-rim.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            zIndex: 'var(--z-backdrop)',
          }}
        />
      )}

      {/* Directional Readability Scrim — translucent over 3D Abyss so castle glows clearly */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: citadel3dActive
            ? 'linear-gradient(105deg, rgba(6, 9, 18, 0.78) 0%, rgba(6, 9, 18, 0.42) 48%, rgba(6, 9, 18, 0.1) 100%)'
            : 'linear-gradient(105deg, rgba(7, 10, 20, 0.94) 0%, rgba(7, 10, 20, 0.78) 48%, rgba(7, 10, 20, 0.36) 100%)',
          zIndex: 1,
        }}
      />

      {/* Bottom Horizon Transition Fade (gentle when 3D is live so flythrough stays continuous) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '110px',
          background: citadel3dActive
            ? 'linear-gradient(to top, rgba(7, 10, 20, 0.35) 0%, rgba(7, 10, 20, 0) 100%)'
            : 'linear-gradient(to top, var(--bg-void) 0%, rgba(7, 10, 20, 0) 100%)',
          zIndex: 2,
        }}
      />

      {/* Ambient Embers + Slash Burst Sparks */}
      <EmberCanvas burstKey={slashCount} />

      {/* Geometric SVG Prism-Edge Slash Arc Overlay */}
      <SlashVfxOverlay slashId={slashCount} visible={slashActive} />

      <div
        className="container prologue-grid"
        style={{
          position: 'relative',
          zIndex: 'var(--z-content)',
        }}
      >
        {/* Left Column: Event Title, Facts & Dialogue */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="prologue-copy"
        >
          <div className="chapter-eyebrow">
            <span className="chapter-code">CH.01 // INFINITE LOOM-CITADEL</span>
            {citadel3dActive && (
              <span className="hanko-seal hanko-seal--story" title={shot.shotName}>
                <Camera size={12} aria-hidden="true" />
                {shot.shotCode}
              </span>
            )}
            <span className="hanko-seal hanko-seal--confirmed">
              Prize Pool: {EVENT_INFO.prizePoolFormatted}
            </span>
            <span className="hanko-seal hanko-seal--coming-soon">
              Timeline: {EVENT_INFO.status.timeline}
            </span>
            {showSliceBadge && (
              <span className="hanko-seal hanko-seal--story">Phase 4 Vertical Slice</span>
            )}
          </div>

          <h1
            id="prologue-title"
            className={`genesis-crest-title ${unveiled ? 'genesis-crest-title--unveiled' : ''}`}
          >
            {EVENT_INFO.name}
          </h1>

          <p
            style={{
              margin: '0 0 1.25rem',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              maxWidth: '48ch',
            }}
          >
            Welcome to <strong style={{ color: 'var(--accent-gold-bright)' }}>The First Loom</strong>{' '}
            — {EVENT_INFO.tagline}
          </p>

          {/* Concise Intro Dialogue Box (Never blocks navigation or event facts) */}
          <div
            className="loom-panel"
            style={{
              padding: '1.05rem 1.2rem',
              marginBottom: '1.35rem',
              maxWidth: '58ch',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '0.45rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--accent-cyan)',
                  textTransform: 'uppercase',
                }}
              >
                Sena Mizuki // Warden of the First Loom
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                }}
              >
                {beatLabel}
              </span>
            </div>

            <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.98rem' }}>
              {unveiled
                ? '“The first golden seam is lit. Explore the domains, the ₹60,000 vault, and the Codex ahead—your world begins here.”'
                : '“Before dawn breaks, one clean stroke parts the mist. Strike with Prism-Edge or step straight into the Genesis Atlas.”'}
            </p>
          </div>

          {/* Primary Action & Accessible Entry Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={triggerSwordMoment}
              className="btn-prism btn-prism--primary"
            >
              {unveiled ? (
                <>
                  <RotateCcw size={17} aria-hidden="true" />
                  Replay Prism-Edge Strike
                </>
              ) : (
                <>
                  <Sword size={17} aria-hidden="true" />
                  Strike: Unveil Genesis
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playChime(587.33);
                if (onBeginJourney) {
                  onBeginJourney();
                } else {
                  document
                    .getElementById('calling')
                    ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
                }
              }}
              className="btn-prism btn-prism--cyan"
            >
              <ArrowDown size={17} aria-hidden="true" />
              Enter the Story
            </button>

            <a
              href="#prizes"
              onClick={(e) => {
                if (!onBeginJourney) return;
                e.preventDefault();
                playChime(659.25);
                document
                  .getElementById('prizes')
                  ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
              }}
              className="btn-prism btn-prism--ghost"
            >
              <Sparkles size={16} aria-hidden="true" />
              Jump to ₹60,000 Prizes
            </a>
          </div>

          {/* Confirmed Official Summary Strip */}
          <dl className="prologue-stats-strip">
            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Prize Pool (Confirmed)
              </dt>
              <dd
                style={{
                  margin: '0.15rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.15rem',
                  color: 'var(--accent-gold-bright)',
                }}
              >
                {EVENT_INFO.prizePoolFormatted}
              </dd>
            </div>
            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Registration
              </dt>
              <dd
                style={{
                  margin: '0.15rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--accent-cyan)',
                }}
              >
                {EVENT_INFO.status.registration}
              </dd>
            </div>
            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Dates &amp; Venue
              </dt>
              <dd
                style={{
                  margin: '0.15rem 0 0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                COMING SOON
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right Column: Sena Mizuki Focal Stage */}
        <div className="prologue-stage">
          <SenaCharacter
            pose={pose}
            height="clamp(250px, 50vh, 560px)"
            enableParallax={true}
          />
          <p
            style={{
              margin: '0.4rem 0 0',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
            }}
          >
            SENA MIZUKI // STATE: {pose.toUpperCase()} (CURATED 2D CEL CUTOUTS)
          </p>
        </div>
      </div>

      <style>{`
        .prologue-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1.5rem;
          align-items: center;
        }
        .prologue-copy,
        .prologue-stage {
          min-width: 0;
          width: 100%;
          position: relative;
        }
        .prologue-stage {
          order: -1;
        }
        .prologue-stats-strip {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(125px, 100%), 1fr));
          gap: 0.75rem;
          margin: 1.5rem 0 0;
          padding-top: 1.15rem;
          border-top: 1px solid rgba(245, 184, 90, 0.18);
          max-width: 100%;
        }
        @media (min-width: 960px) {
          .prologue-grid {
            grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
            gap: 2.5rem;
          }
          .prologue-stage {
            order: 0;
          }
          .prologue-stats-strip {
            max-width: 58ch;
          }
        }
      `}</style>
    </section>
  );
}
