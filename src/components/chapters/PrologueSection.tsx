import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, DoorOpen, Footprints, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import type { SenaPose } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';
import { EmberCanvas } from '../stage/EmberCanvas';
import { SenaCharacter } from '../stage/SenaCharacter';
import { SlashVfxOverlay } from '../stage/SlashVfxOverlay';

interface PrologueSectionProps {
  onBeginJourney?: () => void;
  onEnterCastle?: () => void;
  onToggleWalkMode?: () => void;
  castleEntered?: boolean;
  citadel3dActive?: boolean;
  onTrigger3DSlash?: () => void;
}

/**
 * Act I — The Castle Gate:
 * Standing before the sliding cedar-and-shoji entrance gate of Genesis.
 * Clicking "Enter the Castle" slides the physical 3D doors open, unleashes Sena's
 * blade arc, and lets the visitor step inside or walk freely through the castle.
 */
export function PrologueSection({
  onBeginJourney,
  onEnterCastle,
  onToggleWalkMode,
  castleEntered = false,
  citadel3dActive = false,
  onTrigger3DSlash,
}: PrologueSectionProps) {
  const { reducedMotion } = useMotionPreferences();
  const { playPrismSlash, playChime } = useSoundFx();

  const [pose, setPose] = useState<SenaPose>('draw');
  const [slashActive, setSlashActive] = useState(false);
  const [slashCount, setSlashCount] = useState(0);
  const [unveiled, setUnveiled] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerEnterAndStrike = useCallback(() => {
    clearTimers();
    playPrismSlash();
    onEnterCastle?.();

    if (reducedMotion) {
      setPose('welcome');
      setSlashCount((c) => c + 1);
      setSlashActive(true);
      setUnveiled(true);
      const t = window.setTimeout(() => setSlashActive(false), 450);
      timersRef.current.push(t);
      return;
    }

    setPose('draw');
    setSlashActive(false);

    const t1 = window.setTimeout(() => {
      setPose('slash');
      setSlashCount((c) => c + 1);
      setSlashActive(true);
      onTrigger3DSlash?.();
    }, 240);

    const t2 = window.setTimeout(() => {
      setUnveiled(true);
    }, 520);

    const t3 = window.setTimeout(() => {
      setSlashActive(false);
    }, 900);

    const t4 = window.setTimeout(() => {
      setPose('welcome');
    }, 1350);

    timersRef.current.push(t1, t2, t3, t4);
  }, [clearTimers, onEnterCastle, onTrigger3DSlash, playPrismSlash, reducedMotion]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const isInside = unveiled || castleEntered;

  return (
    <section
      id="prologue"
      aria-labelledby="prologue-title"
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - var(--header-height))',
        display: 'flex',
        alignItems: 'center',
        paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)',
        overflow: 'hidden',
      }}
    >
      {/* 2D Fallback Backdrop (only when 3D Castle is toggled off or WebGL unavailable) */}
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

      {/* Subtle Sumi Wash Only Behind Left Typography — Castle Center/Right Stays Wide Open */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: citadel3dActive
            ? 'linear-gradient(100deg, rgba(10, 9, 13, 0.72) 0%, rgba(10, 9, 13, 0.34) 46%, rgba(10, 9, 13, 0.04) 100%)'
            : 'linear-gradient(105deg, rgba(11, 10, 14, 0.92) 0%, rgba(11, 10, 14, 0.74) 48%, rgba(11, 10, 14, 0.36) 100%)',
          zIndex: 1,
        }}
      />

      <EmberCanvas burstKey={slashCount} />
      <SlashVfxOverlay slashId={slashCount} visible={slashActive} />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 'var(--z-content)',
        }}
      >
        {/* Full-Width Centered Japanese-Styled GENESIS 1.0 Hero Marquee */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: 'clamp(1.6rem, 3.5vw, 2.5rem)',
          }}
        >
          <div className="chapter-eyebrow" style={{ justifyContent: 'center' }}>
            <span className="chapter-kanji">第一幕 · ジェネシス 1.0</span>
            <span className="chapter-code">Act I · The Castle Gate</span>
          </div>

          <h1
            id="prologue-title"
            className={`genesis-crest-title ${isInside ? 'genesis-crest-title--unveiled' : ''}`}
            style={{
              textAlign: 'center',
              marginBottom: '0.4rem',
            }}
          >
            {EVENT_INFO.name}{' '}
            <span style={{ color: 'var(--accent-vermilion)' }}>1.0</span>
          </h1>

          <p
            style={{
              margin: '0 0 0.65rem',
              fontFamily: 'var(--font-jp-display)',
              fontSize: 'clamp(1.08rem, 2.65vw, 2.25rem)',
              fontWeight: 400,
              letterSpacing: '0.11em',
              textTransform: 'uppercase',
              color: 'var(--accent-gold-bright)',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.9)',
            }}
          >
            Beginning of Something New
          </p>

          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.4vw, 1.12rem)',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              maxWidth: '52ch',
              textShadow: '0 2px 14px rgba(0,0,0,0.7)',
            }}
          >
            {EVENT_INFO.tagline}
          </p>
        </motion.div>

        <div className="prologue-grid">
          {/* Left Column: Clean Dialogue & Action Controls */}
          <div className="prologue-copy">

          {/* Clean Anime Subtitle Line (No Boxed Clutter) */}
          <p
            style={{
              margin: '0 0 1.65rem',
              paddingLeft: '0.95rem',
              borderLeft: '2px solid var(--accent-vermilion)',
              color: 'var(--text-primary)',
              fontSize: '0.98rem',
              maxWidth: '50ch',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)',
            }}
          >
            <strong
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                color: 'var(--accent-gold-bright)',
                marginBottom: '0.2rem',
              }}
            >
              Sena Mizuki — Warden of the Castle
            </strong>
            {isInside
              ? '“The shoji doors are open. Step through the lantern corridors ahead, or walk the tatami halls yourself.”'
              : '“Beyond these cedar doors lies an endless castle built from unfinished sparks. Enter—and let Genesis begin.”'}
          </p>

          {/* Clean Primary Entry Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.7rem',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={triggerEnterAndStrike}
              className="btn-anime btn-anime--primary"
            >
              {isInside ? (
                <>
                  <RotateCcw size={16} aria-hidden="true" />
                  Replay Gate Opening
                </>
              ) : (
                <>
                  <DoorOpen size={17} aria-hidden="true" />
                  Enter the Castle
                </>
              )}
            </button>

            {citadel3dActive && onToggleWalkMode && (
              <button
                type="button"
                onClick={() => {
                  onEnterCastle?.();
                  onToggleWalkMode();
                }}
                className="btn-anime btn-anime--gold"
              >
                <Footprints size={16} aria-hidden="true" />
                Walk Inside (3D)
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playChime(587.33);
                onEnterCastle?.();
                if (onBeginJourney) {
                  onBeginJourney();
                } else {
                  document
                    .getElementById('calling')
                    ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
                }
              }}
              className="btn-anime btn-anime--ghost"
            >
              <ArrowDown size={16} aria-hidden="true" />
              Continue Halls
            </button>

            <a
              href="#prizes"
              onClick={(e) => {
                if (!onBeginJourney) return;
                e.preventDefault();
                playChime(659.25);
                onEnterCastle?.();
                document
                  .getElementById('prizes')
                  ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
              }}
              className="btn-anime btn-anime--ghost"
            >
              <Sparkles size={15} aria-hidden="true" />
              ₹60,000 Prizes
            </a>
          </div>

          {/* Uncluttered Official Fact Line */}
          <dl className="prologue-stats-strip">
            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Prize Pool
              </dt>
              <dd
                style={{
                  margin: '0.12rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.18rem',
                  color: 'var(--accent-gold-bright)',
                }}
              >
                {EVENT_INFO.prizePoolFormatted}
              </dd>
            </div>
            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Registration
              </dt>
              <dd
                style={{
                  margin: '0.12rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--text-primary)',
                }}
              >
                {EVENT_INFO.status.registration}
              </dd>
            </div>
            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Schedule
              </dt>
              <dd
                style={{
                  margin: '0.12rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {EVENT_INFO.status.timeline}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Sena Standing Before the Castle Gate */}
        <div className="prologue-stage">
          <SenaCharacter
            pose={pose}
            height="clamp(230px, 44vh, 460px)"
            enableParallax={true}
          />
        </div>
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
          grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr));
          gap: 0.75rem;
          margin: 1.75rem 0 0;
          padding-top: 1.1rem;
          border-top: 1px solid rgba(212, 166, 90, 0.22);
          max-width: 100%;
        }
        @media (min-width: 960px) {
          .prologue-grid {
            grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
            gap: 2.5rem;
          }
          .prologue-stage {
            order: 0;
          }
          .prologue-stats-strip {
            max-width: 52ch;
          }
        }
      `}</style>
    </section>
  );
}
