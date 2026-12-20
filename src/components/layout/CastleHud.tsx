import { type MutableRefObject } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Camera,
  Compass,
  DoorOpen,
  Eye,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CASTLE_WAYPOINTS, type CastleRoomId } from '../../controllers/castleRooms';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { EVENT_INFO } from '../../data/eventData';
import type { CameraPovMode, CastleHoverInfo, WalkPadVector } from '../stage/BigJapaneseCastle3D';
import { SenaCharacter } from '../stage/SenaCharacter';

interface CastleHudProps {
  entered: boolean;
  seated?: boolean;
  cameraMode?: CameraPovMode;
  onToggleCameraMode?: () => void;
  currentRoom: CastleRoomId;
  hoverInfo: CastleHoverInfo | null;
  touchWalkRef: MutableRefObject<WalkPadVector>;
  onEnterCastle: () => void;
  onNavigateRoom: (room: CastleRoomId) => void;
  onInspectRoom: (room: CastleRoomId | 'lounge' | 'all') => void;
  citadel3dActive: boolean;
}

/**
 * Unobtrusive Japanese Anime Castle HUD:
 * - Slim top bar: GENESIS brand + current room + POV toggle + All Facts + 3D/SFX toggles
 * - Clean Gate arrival prompt before entering (zero boring stacked cards)
 * - Compact bottom Room Wayfinder strip + Touch Walk/Jump D-pad + 3D hover tooltip
 */
export function CastleHud({
  entered,
  seated = false,
  cameraMode = 'first',
  onToggleCameraMode,
  currentRoom,
  hoverInfo,
  touchWalkRef,
  onEnterCastle,
  onNavigateRoom,
  onInspectRoom,
  citadel3dActive,
}: CastleHudProps) {
  const { reducedMotion, toggleReducedMotion, soundEnabled, toggleSound } = useMotionPreferences();
  const activeWp = CASTLE_WAYPOINTS.find((w) => w.roomId === currentRoom) ?? CASTLE_WAYPOINTS[0];

  const setWalk = (f: number, s: number) => {
    touchWalkRef.current = { ...touchWalkRef.current, forward: f, strafe: s };
  };

  const triggerJump = () => {
    touchWalkRef.current = { ...touchWalkRef.current, jumpRequested: true };
  };

  return (
    <>
      {/* 1. Slim Top Editorial Bar */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 'var(--z-header)',
          height: 'var(--header-height)',
          background: 'linear-gradient(to bottom, rgba(11, 10, 14, 0.88) 0%, rgba(11, 10, 14, 0.45) 100%)',
          borderBottom: '1px solid rgba(212, 166, 90, 0.16)',
          pointerEvents: 'auto',
        }}
      >
        <div
          className="container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.6rem',
          }}
        >
          {/* Crest + Current Room */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
            <a
              href="#prologue"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoom('prologue');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '2px',
                  border: '1px solid rgba(201, 64, 56, 0.85)',
                  background: 'rgba(201, 64, 56, 0.2)',
                  color: '#f4b7ae',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-crest)',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                }}
              >
                創
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-crest)',
                  fontWeight: 800,
                  fontSize: 'clamp(0.86rem, 3.3vw, 1.08rem)',
                  letterSpacing: 'clamp(0.05em, 0.35vw, 0.14em)',
                  color: 'var(--text-primary)',
                }}
              >
                {EVENT_INFO.name}
              </span>
            </a>

            {entered && (
              <span
                className="castle-room-crumb"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.84rem',
                  color: 'var(--accent-gold-bright)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {activeWp.kanji} · {activeWp.title}
              </span>
            )}
          </div>

          {/* Right Action Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
            {entered && citadel3dActive && onToggleCameraMode && (
              <button
                type="button"
                onClick={onToggleCameraMode}
                aria-pressed={cameraMode === 'third'}
                aria-label={
                  cameraMode === 'third'
                    ? 'Third-person character camera active; switch to first-person POV'
                    : 'First-person POV camera active; switch to third-person character view'
                }
                title="Toggle 1st / 3rd Person POV Camera (V)"
                className="btn-anime btn-anime--ghost"
                style={{
                  minHeight: '34px',
                  padding: '0.3rem 0.55rem',
                  fontSize: '0.75rem',
                  whiteSpace: 'nowrap',
                }}
              >
                <Camera size={14} aria-hidden="true" />
                <span>
                  {cameraMode === 'third' ? '3rd' : '1st'}
                  <span className="hud-btn-text"> POV</span>
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onInspectRoom('all')}
              aria-label="All Facts"
              className="btn-anime btn-anime--gold"
              style={{
                minHeight: '34px',
                padding: '0.3rem 0.58rem',
                fontSize: '0.76rem',
                whiteSpace: 'nowrap',
              }}
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>
                <span className="hud-btn-text">All </span>Facts
              </span>
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              aria-label={
                reducedMotion
                  ? 'Reduced motion active; switch to full 3D motion'
                  : 'Full 3D motion active; switch to reduced motion'
              }
              title={reducedMotion ? 'Enable 3D Castle' : 'Reduced Motion (2D View)'}
              className="btn-anime btn-anime--ghost"
              style={{ minHeight: '34px', padding: '0.3rem 0.55rem', fontSize: '0.75rem' }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span className="hud-btn-text">{reducedMotion ? '2D' : '3D'}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled ? 'Sound effects enabled; mute' : 'Sound effects muted; enable'
              }
              title={soundEnabled ? 'Mute Audio' : 'Enable Castle Audio'}
              className="btn-anime btn-anime--ghost"
              style={{ minHeight: '34px', padding: '0.3rem 0.55rem', fontSize: '0.75rem' }}
            >
              {soundEnabled ? (
                <Volume2 size={14} aria-hidden="true" />
              ) : (
                <VolumeX size={14} aria-hidden="true" />
              )}
              <span className="hud-btn-text">{soundEnabled ? 'SFX' : 'Muted'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Interactive Castle UI Landmark */}
      <main id="main-content" tabIndex={-1}>
        {entered && <h1 className="sr-only">GENESIS Hackathon — Interactive 3D Castle</h1>}

        {/* Clean Castle Gate Arrival Screen (Only before clicking Enter the Castle) */}
        {!entered && (
        <section
          aria-labelledby="gate-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-content)',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Left-edge legibility wash only */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(95deg, rgba(10, 9, 13, 0.78) 0%, rgba(10, 9, 13, 0.35) 45%, rgba(10, 9, 13, 0.04) 100%)',
            }}
          />

          <div
            className="container gate-arrival-grid"
            style={{ position: 'relative', zIndex: 2 }}
          >
            <div style={{ pointerEvents: 'auto', maxWidth: '50ch' }}>
              <div className="chapter-eyebrow">
                <span className="chapter-kanji">第一幕 · 門</span>
                <span className="chapter-code">Otemon Entrance Gate</span>
              </div>

              <h1 id="gate-title" className="genesis-crest-title">
                {EVENT_INFO.name}
              </h1>

              <p
                style={{
                  margin: '0 0 1.25rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
                  color: 'var(--text-secondary)',
                }}
              >
                {EVENT_INFO.tagline} ·{' '}
                <strong style={{ color: 'var(--accent-gold-bright)' }}>
                  {EVENT_INFO.prizePoolFormatted}
                </strong>{' '}
                Prize Pool · Registration {EVENT_INFO.status.registration}
              </p>

              <p
                style={{
                  margin: '0 0 1.5rem',
                  paddingLeft: '0.85rem',
                  borderLeft: '2px solid var(--accent-vermilion)',
                  color: 'var(--text-primary)',
                  fontSize: '0.96rem',
                }}
              >
                <strong
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.8rem',
                    color: 'var(--accent-gold-bright)',
                  }}
                >
                  Sena Mizuki
                </strong>
                “Step past the cedar gate. Walk the halls yourself, open the doors, and click any
                shrine or bell inside.”
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                <button
                  type="button"
                  onClick={onEnterCastle}
                  className="btn-anime btn-anime--primary"
                >
                  <DoorOpen size={17} aria-hidden="true" />
                  Enter the Castle
                </button>

                <button
                  type="button"
                  onClick={() => onInspectRoom('prizes')}
                  className="btn-anime btn-anime--gold"
                >
                  View ₹60,000 Prizes
                </button>

                <button
                  type="button"
                  onClick={() => onInspectRoom('all')}
                  className="btn-anime btn-anime--ghost"
                >
                  All Event Facts
                </button>
              </div>
            </div>

            <div className="gate-sena-wrap" aria-hidden="true">
              <SenaCharacter
                pose="welcome"
                height="clamp(220px, 46vh, 470px)"
                enableParallax={false}
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. Subtle Floating 3D Object Hover Tooltip */}
      {entered && hoverInfo && citadel3dActive && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: Math.min(Math.max(hoverInfo.screenX + 16, 12), window.innerWidth - 236),
            top: Math.min(Math.max(hoverInfo.screenY - 56, 72), window.innerHeight - 138),
            zIndex: 'var(--z-vfx)',
            pointerEvents: 'none',
            padding: '0.45rem 0.75rem',
            background: 'rgba(13, 11, 16, 0.9)',
            border: '1px solid var(--border-wood-strong)',
            borderLeft: '2px solid var(--accent-vermilion)',
            borderRadius: '2px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.84rem',
              color: 'var(--text-primary)',
            }}
          >
            {hoverInfo.title}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-gold-bright)' }}>
            {hoverInfo.actionHint}
          </div>
        </div>
      )}

      {/* 4. Mobile / Touch Walk D-Pad (when inside 3D castle) */}
      {entered && citadel3dActive && (
        <div
          aria-label="Touch walk controls"
          className="castle-touch-dpad"
          style={{
            position: 'fixed',
            left: '0.85rem',
            bottom: '4.5rem',
            zIndex: 'var(--z-rail)',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 38px)',
            gridTemplateRows: 'repeat(3, 38px)',
            gap: '4px',
          }}
        >
          <div />
          <button
            type="button"
            aria-label="Walk Forward"
            onPointerDown={() => setWalk(1, 0)}
            onPointerUp={() => setWalk(0, 0)}
            onPointerLeave={() => setWalk(0, 0)}
            className="dpad-btn"
          >
            <ArrowUp size={16} />
          </button>
          <div />
          <button
            type="button"
            aria-label="Walk Left"
            onPointerDown={() => setWalk(0, -1)}
            onPointerUp={() => setWalk(0, 0)}
            onPointerLeave={() => setWalk(0, 0)}
            className="dpad-btn"
          >
            <ArrowLeft size={16} />
          </button>
          <div />
          <button
            type="button"
            aria-label="Walk Right"
            onPointerDown={() => setWalk(0, 1)}
            onPointerUp={() => setWalk(0, 0)}
            onPointerLeave={() => setWalk(0, 0)}
            className="dpad-btn"
          >
            <ArrowRight size={16} />
          </button>
          <div />
          <button
            type="button"
            aria-label="Walk Backward"
            onPointerDown={() => setWalk(-1, 0)}
            onPointerUp={() => setWalk(0, 0)}
            onPointerLeave={() => setWalk(0, 0)}
            className="dpad-btn"
          >
            <ArrowDown size={16} />
          </button>
          <button
            type="button"
            aria-label="Jump"
            onClick={triggerJump}
            className="dpad-btn"
            style={{ fontSize: '0.62rem', fontWeight: 700 }}
          >
            JMP
          </button>
        </div>
      )}

      {entered && seated && citadel3dActive && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: '4.4rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 'var(--z-rail)',
            padding: '0.45rem 0.9rem',
            background: 'rgba(13, 11, 16, 0.9)',
            border: '1px solid var(--border-wood)',
            borderRadius: '2px',
            fontFamily: 'var(--font-display)',
            fontSize: '0.82rem',
            color: 'var(--accent-gold-bright)',
            whiteSpace: 'nowrap',
          }}
        >
          Seated at Team Tea Lounge · Press W or Space to Stand Up
        </div>
      )}

      {/* 5. Sleek Bottom Room Wayfinder & Controls */}
      {entered && (
        <nav
          aria-label="Castle rooms wayfinder"
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 'var(--z-rail)',
            background: 'linear-gradient(to top, rgba(11, 10, 14, 0.94) 0%, rgba(11, 10, 14, 0.72) 100%)',
            borderTop: '1px solid rgba(212, 166, 90, 0.2)',
            padding: '0.45rem var(--page-pad-x)',
          }}
        >
          <div
            style={{
              maxWidth: 'var(--container-max)',
              marginInline: 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
            }}
          >
            <span
              className="walk-hint-desktop"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
              }}
            >
              <Compass size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
              WASD · Shift Run · Space Jump · V POV · Drag Look
            </span>

            {/* Horizontal scrollable room selector */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.24rem',
                flex: '1 1 auto',
                minWidth: 0,
                overflowX: 'auto',
                scrollbarWidth: 'none',
                paddingBlock: '2px',
              }}
            >
              {CASTLE_WAYPOINTS.map((wp) => {
                const active = wp.roomId === currentRoom;
                return (
                  <button
                    key={wp.roomId}
                    type="button"
                    onClick={() => onNavigateRoom(wp.roomId)}
                    aria-current={active ? 'location' : undefined}
                    style={{
                      padding: '0.28rem 0.52rem',
                      borderRadius: '2px',
                      border: active
                        ? '1px solid rgba(201, 64, 56, 0.75)'
                        : '1px solid var(--border-subtle)',
                      background: active ? 'rgba(201, 64, 56, 0.22)' : 'rgba(13, 11, 16, 0.72)',
                      color: active ? '#fdfaf5' : 'var(--text-secondary)',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.74rem',
                      fontWeight: active ? 700 : 500,
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {wp.kanji} {wp.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onInspectRoom(currentRoom)}
              className="btn-anime btn-anime--primary"
              style={{
                minHeight: '34px',
                padding: '0.28rem 0.72rem',
                fontSize: '0.76rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Inspect</span>
            </button>
          </div>
        </nav>
      )}
      </main>

      <style>{`
        .castle-room-crumb,
        .hud-btn-text,
        .walk-hint-desktop {
          display: none;
        }
        .gate-arrival-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1rem;
          align-items: center;
        }
        .gate-sena-wrap {
          display: none;
        }
        .dpad-btn {
          width: 38px;
          height: 38px;
          border-radius: 3px;
          border: 1px solid rgba(212, 166, 90, 0.35);
          background: rgba(13, 11, 16, 0.76);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          touch-action: none;
        }
        .dpad-btn:active {
          background: var(--accent-vermilion);
        }
        @media (min-width: 720px) {
          .castle-room-crumb,
          .hud-btn-text {
            display: inline;
          }
          .gate-arrival-grid {
            grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          }
          .gate-sena-wrap {
            display: block;
          }
        }
        @media (min-width: 1120px) {
          .walk-hint-desktop {
            display: inline;
          }
          .castle-touch-dpad {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
