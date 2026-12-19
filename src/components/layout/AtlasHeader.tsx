import { useEffect, useState } from 'react';
import { Box, Compass, Menu, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import { CHAPTERS } from '../../data/chapters';
import { EVENT_INFO } from '../../data/eventData';

interface AtlasHeaderProps {
  activeChapterId: string;
  availableChapterCount?: number;
  onSelectChapter?: (chapterId: string) => void;
}

/**
 * Persistent accessible top bar providing conventional navigation fallback,
 * 3D World toggle, explicit Reduced-Motion toggle, Audio toggle, and Registration status.
 */
export function AtlasHeader({
  activeChapterId,
  availableChapterCount = CHAPTERS.length,
  onSelectChapter,
}: AtlasHeaderProps) {
  const {
    reducedMotion,
    toggleReducedMotion,
    soundEnabled,
    toggleSound,
    citadel3dEnabled,
    toggleCitadel3d,
  } = useMotionPreferences();
  const { playChime } = useSoundFx();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNav = (id: string) => {
    setDrawerOpen(false);
    playChime(659.25);
    if (onSelectChapter) {
      onSelectChapter(id);
    } else {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const visibleChapters = CHAPTERS.slice(0, availableChapterCount);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-header)',
        height: 'var(--header-height)',
        background: 'rgba(7, 10, 20, 0.86)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(245, 184, 90, 0.2)',
      }}
    >
      <div
        className="container"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        {/* Brand Crest */}
        <a
          href="#prologue"
          onClick={(e) => {
            e.preventDefault();
            handleNav('prologue');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '6px',
              border: '1px solid var(--accent-gold)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(245, 184, 90, 0.1)',
              color: 'var(--accent-gold)',
            }}
          >
            <Compass size={16} />
          </span>
          <span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-crest)',
                fontWeight: 700,
                fontSize: '1.05rem',
                letterSpacing: '0.12em',
                color: 'var(--text-primary)',
                lineHeight: 1.1,
              }}
            >
              {EVENT_INFO.name}
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.64rem',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              {EVENT_INFO.worldSubtitle}
            </span>
          </span>
        </a>

        {/* Desktop Quick Links */}
        <nav aria-label="Primary chapter atlas" className="atlas-desktop-nav">
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {visibleChapters.map((ch) => {
              const isActive = activeChapterId === ch.id;
              return (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(ch.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.32rem 0.48rem',
                      borderRadius: '5px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.78rem',
                      fontWeight: isActive ? 700 : 500,
                      textDecoration: 'none',
                      color: isActive ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                      background: isActive ? 'rgba(245, 184, 90, 0.14)' : 'transparent',
                      border: isActive
                        ? '1px solid rgba(245, 184, 90, 0.4)'
                        : '1px solid transparent',
                    }}
                  >
                    {ch.shortTitle}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
          <span
            className="hanko-seal hanko-seal--coming-soon atlas-reg-pill"
            style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            Reg: {EVENT_INFO.status.registration}
          </span>

          <button
            type="button"
            onClick={toggleCitadel3d}
            disabled={reducedMotion}
            aria-pressed={citadel3dEnabled}
            aria-label={
              citadel3dEnabled
                ? '3D Citadel world enabled; switch to 2D art fallback'
                : '3D Citadel world disabled; enable 3D castle cinematography'
            }
            title={
              reducedMotion
                ? '3D camera flight paused in Reduced Motion mode'
                : citadel3dEnabled
                  ? 'Switch to 2D artwork backdrop'
                  : 'Enable 3D Infinite Citadel'
            }
            className="btn-prism btn-prism--ghost"
            style={{
              minHeight: '36px',
              padding: '0.35rem 0.6rem',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Box size={14} aria-hidden="true" />
            <span className="atlas-btn-label">{citadel3dEnabled ? '3D: On' : '3D: Off'}</span>
          </button>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            aria-label={
              reducedMotion
                ? 'Reduced motion active; switch to full motion'
                : 'Full motion active; switch to reduced motion'
            }
            title={reducedMotion ? 'Switch to Full Motion' : 'Switch to Reduced Motion'}
            className="btn-prism btn-prism--ghost"
            style={{
              minHeight: '36px',
              padding: '0.35rem 0.6rem',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span className="atlas-btn-label">{reducedMotion ? 'Motion: Min' : 'Motion: On'}</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? 'Sound effects enabled; mute sound effects'
                : 'Sound effects muted; enable sound effects'
            }
            title={soundEnabled ? 'Mute interactive sound effects' : 'Enable subtle sound effects'}
            className="btn-prism btn-prism--ghost"
            style={{
              minHeight: '36px',
              padding: '0.35rem 0.6rem',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {soundEnabled ? (
              <Volume2 size={14} aria-hidden="true" />
            ) : (
              <VolumeX size={14} aria-hidden="true" />
            )}
            <span className="atlas-btn-label">{soundEnabled ? 'SFX: On' : 'SFX: Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            aria-expanded={drawerOpen}
            aria-controls="atlas-drawer"
            aria-label="Open chapter index menu"
            className="btn-prism btn-prism--ghost atlas-menu-btn"
            style={{ minHeight: '36px', padding: '0.35rem 0.6rem' }}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Responsive Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="atlas-drawer"
            aria-label="Chapter Index Drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
            style={{
              position: 'absolute',
              top: 'var(--header-height)',
              left: 0,
              right: 0,
              background: 'var(--surface-glass-strong)',
              borderBottom: '1px solid var(--border-brass)',
              padding: '1rem var(--page-pad-x) 1.25rem',
              zIndex: 'var(--z-header)',
            }}
          >
            <div
              className="container"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                gap: '0.55rem',
                paddingInline: 0,
              }}
            >
              {visibleChapters.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(ch.id);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.15rem',
                    padding: '0.65rem 0.8rem',
                    borderRadius: '6px',
                    textDecoration: 'none',
                    background:
                      activeChapterId === ch.id
                        ? 'rgba(245, 184, 90, 0.16)'
                        : 'rgba(15, 22, 42, 0.72)',
                    border:
                      activeChapterId === ch.id
                        ? '1px solid var(--border-brass-strong)'
                        : '1px solid var(--border-subtle)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {ch.code} // {ch.location}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {ch.title}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        .atlas-desktop-nav { display: none; }
        .atlas-reg-pill { display: none; }
        .atlas-btn-label { display: none; }
        @media (min-width: 640px) {
          .atlas-btn-label { display: inline; }
        }
        @media (min-width: 1180px) {
          .atlas-desktop-nav { display: block; }
          .atlas-menu-btn { display: none; }
        }
        @media (min-width: 1380px) {
          .atlas-reg-pill { display: inline-flex; }
        }
      `}</style>
    </header>
  );
}
