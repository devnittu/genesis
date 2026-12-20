import { useRef, useState, type MutableRefObject, type PointerEvent as ReactPointerEvent } from 'react';
import {
  BookOpen,
  Camera,
  Compass,
  DoorOpen,
  Eye,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { CASTLE_WAYPOINTS, type CastleRoomId } from '../../controllers/castleRooms';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { EVENT_INFO } from '../../data/eventData';
import type { CameraPovMode, CastleHoverInfo, WalkPadVector } from '../stage/BigJapaneseCastle3D';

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
  cameraMode = 'third',
  onToggleCameraMode,
  currentRoom,
  hoverInfo,
  touchWalkRef,
  onEnterCastle,
  onNavigateRoom,
  onInspectRoom,
  citadel3dActive,
}: CastleHudProps) {
  const { citadel3dEnabled, toggleCitadel3d, soundEnabled, toggleSound } = useMotionPreferences();
  const activeWp = CASTLE_WAYPOINTS.find((w) => w.roomId === currentRoom) ?? CASTLE_WAYPOINTS[0];

  const [sprintLocked, setSprintLocked] = useState(false);
  const sprintLockRef = useRef(false);
  const stickPointerIdRef = useRef<number | null>(null);
  const knobRef = useRef<HTMLDivElement | null>(null);
  const jumpTouchFiredRef = useRef(false);

  const updateStickFromPointer = (el: HTMLElement, clientX: number, clientY: number) => {
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = Math.max(24, rect.width * 0.5 - 18);
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      const k = maxR / dist;
      dx *= k;
      dy *= k;
    }
    const clampedFrac = Math.min(1, dist / maxR);
    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }
    touchWalkRef.current = {
      ...touchWalkRef.current,
      forward: -dy / maxR,
      strafe: dx / maxR,
      sprint: sprintLockRef.current || clampedFrac > 0.74,
    };
  };

  const resetStick = () => {
    stickPointerIdRef.current = null;
    if (knobRef.current) {
      knobRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
    touchWalkRef.current = {
      ...touchWalkRef.current,
      forward: 0,
      strafe: 0,
      sprint: sprintLockRef.current,
    };
  };

  const handleStickDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (stickPointerIdRef.current !== null) return;
    const pid = e.pointerId ?? 1;
    stickPointerIdRef.current = pid;
    try {
      e.currentTarget.setPointerCapture?.(pid);
    } catch {
      // Ignore synthetic JSDOM events without active pointer ids
    }
    updateStickFromPointer(e.currentTarget, e.clientX, e.clientY);
  };

  const handleStickMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const pid = e.pointerId ?? 1;
    if (stickPointerIdRef.current !== pid) return;
    e.stopPropagation();
    updateStickFromPointer(e.currentTarget, e.clientX, e.clientY);
  };

  const handleStickEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const pid = e.pointerId ?? 1;
    if (stickPointerIdRef.current !== pid) return;
    e.stopPropagation();
    try {
      if (e.currentTarget.hasPointerCapture?.(pid)) {
        e.currentTarget.releasePointerCapture(pid);
      }
    } catch {
      // Safe no-op
    }
    resetStick();
  };

  const toggleSprintLock = () => {
    const next = !sprintLockRef.current;
    sprintLockRef.current = next;
    setSprintLocked(next);
    touchWalkRef.current = { ...touchWalkRef.current, sprint: next };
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
                  fontFamily: 'var(--font-jp-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(0.84rem, 3.1vw, 1.05rem)',
                  letterSpacing: 'clamp(0.04em, 0.3vw, 0.1em)',
                  color: 'var(--text-primary)',
                }}
              >
                {EVENT_INFO.name}{' '}
                <span style={{ color: 'var(--accent-vermilion)' }}>1.0</span>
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
              onClick={toggleCitadel3d}
              aria-pressed={!citadel3dEnabled}
              aria-label={
                citadel3dEnabled
                  ? '3D Castle active; switch to 2D fallback view'
                  : '2D view active; switch to 3D Castle'
              }
              title={citadel3dEnabled ? 'Switch to 2D View' : 'Enable 3D Castle'}
              className="btn-anime btn-anime--ghost"
              style={{ minHeight: '34px', padding: '0.3rem 0.55rem', fontSize: '0.75rem' }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span className="hud-btn-text">{citadel3dEnabled ? '3D' : '2D'}</span>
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

        {/* Dead-Center Monumental Japanese-Font Hero Arrival Screen */}
        {!entered && (
        <section
          aria-labelledby="gate-title"
          className="gate-arrival-section"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-content)',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--header-height) 1rem 1rem',
          }}
        >
          {/* Subtle dead-center contrast vignette preserving full 3D Gate visibility */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(10, 9, 13, 0.72) 0%, rgba(10, 9, 13, 0.34) 50%, rgba(10, 9, 13, 0.08) 100%)',
            }}
          />

          <div
            className="container gate-arrival-center"
            style={{ position: 'relative', zIndex: 2, pointerEvents: 'none' }}
          >
            <div
              style={{
                pointerEvents: 'none',
                maxWidth: '76rem',
                marginInline: 'auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div className="chapter-eyebrow" style={{ justifyContent: 'center', marginBottom: '0.45rem' }}>
                <span className="chapter-kanji">第一幕 · ジェネシス 1.0</span>
                <span className="chapter-code">Otemon Entrance Gate</span>
              </div>

              <h1
                id="gate-title"
                className="genesis-crest-title"
                style={{
                  fontFamily: 'var(--font-jp-display)',
                  fontSize: 'clamp(1.95rem, 7.8vw, 7.1rem)',
                  fontWeight: 400,
                  letterSpacing: 'clamp(0.03em, 0.25vw, 0.08em)',
                  whiteSpace: 'nowrap',
                  color: '#fcf5e6',
                  marginBottom: '0.4rem',
                  textShadow: '0 6px 36px rgba(0, 0, 0, 0.94)',
                }}
              >
                {EVENT_INFO.name}{' '}
                <span style={{ color: 'var(--accent-vermilion)' }}>1.0</span>
              </h1>

              <p
                style={{
                  margin: '0 0 0.85rem',
                  fontFamily: 'var(--font-jp-display)',
                  fontSize: 'clamp(1.08rem, 2.65vw, 2.25rem)',
                  fontWeight: 400,
                  letterSpacing: '0.11em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-gold-bright)',
                  lineHeight: 1.24,
                  textShadow: '0 4px 24px rgba(0, 0, 0, 0.92)',
                }}
              >
                Beginning of Something New
              </p>

              <p
                style={{
                  margin: '0 0 1.2rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(0.86rem, 1.3vw, 1.05rem)',
                  color: 'var(--text-secondary)',
                }}
              >
                {EVENT_INFO.tagline} ·{' '}
                <strong style={{ color: 'var(--accent-gold-bright)' }}>
                  {EVENT_INFO.prizePoolFormatted}
                </strong>{' '}
                Prize Pool · Registration {EVENT_INFO.status.registration}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.7rem',
                  pointerEvents: 'auto',
                }}
              >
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

      {/* 4. Mobile / Touch 360° Analog Joystick & Instant Action Buttons */}
      {entered && citadel3dActive && (
        <>
          <div
            role="application"
            aria-label="Touch walk controls — drag to steer, edge to sprint"
            className="castle-touch-dpad castle-touch-analog"
            onPointerDown={handleStickDown}
            onPointerMove={handleStickMove}
            onPointerUp={handleStickEnd}
            onPointerCancel={handleStickEnd}
            onLostPointerCapture={resetStick}
          >
            <div className="touch-analog-ring" aria-hidden="true" />
            <div ref={knobRef} className="touch-analog-knob" aria-hidden="true" />
            <span className="touch-analog-label" aria-hidden="true">
              MOVE
            </span>
          </div>

          <div
            aria-label="Touch movement actions"
            className="castle-touch-actions"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-pressed={sprintLocked}
              aria-label={sprintLocked ? 'Sprint locked on; tap to walk' : 'Sprint mode; tap to lock fast run'}
              onClick={toggleSprintLock}
              className={`touch-pill-btn ${sprintLocked ? 'is-active' : ''}`}
            >
              <Zap size={13} aria-hidden="true" />
              <span>{sprintLocked ? 'DASH' : 'WALK'}</span>
            </button>

            <button
              type="button"
              aria-label="Jump"
              onPointerDown={(e) => {
                e.stopPropagation();
                jumpTouchFiredRef.current = true;
                triggerJump();
              }}
              onClick={() => {
                if (jumpTouchFiredRef.current) {
                  jumpTouchFiredRef.current = false;
                  return;
                }
                triggerJump();
              }}
              className="touch-jump-btn"
            >
              JMP
            </button>
          </div>
        </>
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
                    title={
                      wp.roomId === 'prologue'
                        ? 'Exit Otemon Gate & Return to Front Page'
                        : wp.title
                    }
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
                    {wp.kanji} {wp.roomId === 'prologue' ? 'Exit Gate' : wp.shortLabel}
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
        @keyframes gateArrivalReveal {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .gate-arrival-section {
          animation: gateArrivalReveal 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .castle-room-crumb,
        .hud-btn-text,
        .walk-hint-desktop {
          display: none;
        }
        .gate-arrival-center {
          width: 100%;
        }
        .castle-touch-analog {
          position: fixed;
          left: 0.9rem;
          bottom: 4.35rem;
          z-index: var(--z-rail);
          width: 108px;
          height: 108px;
          border-radius: 50%;
          border: 1px solid rgba(212, 166, 90, 0.36);
          background: radial-gradient(circle, rgba(16, 13, 20, 0.62) 0%, rgba(10, 9, 14, 0.82) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
        }
        .touch-analog-ring {
          position: absolute;
          inset: 14px;
          border-radius: 50%;
          border: 1px dashed rgba(212, 166, 90, 0.25);
          pointer-events: none;
        }
        .touch-analog-knob {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1.5px solid rgba(242, 198, 120, 0.88);
          background: radial-gradient(circle at 35% 30%, rgba(220, 78, 66, 0.92), rgba(145, 36, 30, 0.95));
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.55);
          pointer-events: none;
          will-change: transform;
        }
        .touch-analog-label {
          position: absolute;
          bottom: 6px;
          font-family: var(--font-display);
          font-size: 0.56rem;
          letter-spacing: 0.14em;
          color: rgba(242, 198, 120, 0.58);
          pointer-events: none;
        }
        .castle-touch-actions {
          position: fixed;
          right: 0.9rem;
          bottom: 4.5rem;
          z-index: var(--z-rail);
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
          touch-action: none;
          user-select: none;
        }
        .touch-pill-btn {
          min-height: 32px;
          padding: 0.25rem 0.62rem;
          border-radius: 999px;
          border: 1px solid rgba(212, 166, 90, 0.42);
          background: rgba(13, 11, 16, 0.82);
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--font-display);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          cursor: pointer;
          touch-action: manipulation;
        }
        .touch-pill-btn.is-active {
          border-color: var(--accent-gold-bright);
          background: rgba(212, 166, 90, 0.25);
          color: var(--accent-gold-bright);
        }
        .touch-jump-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1.5px solid rgba(242, 198, 120, 0.72);
          background: rgba(201, 64, 56, 0.86);
          color: #fdfaf5;
          font-family: var(--font-display);
          font-size: 0.76rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
          cursor: pointer;
          touch-action: manipulation;
        }
        .touch-jump-btn:active {
          transform: scale(0.94);
          background: var(--accent-vermilion);
        }
        @media (max-height: 480px) {
          .castle-touch-analog,
          .castle-touch-actions {
            bottom: 3.65rem;
          }
        }
        @media (min-width: 720px) {
          .castle-room-crumb,
          .hud-btn-text {
            display: inline;
          }
        }
        @media (min-width: 1120px) {
          .walk-hint-desktop {
            display: inline;
          }
        }
        @media (min-width: 1120px) and (pointer: fine) {
          .castle-touch-dpad,
          .castle-touch-actions {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
