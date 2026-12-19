import { useEffect, useState } from 'react';
import { Box, Footprints, Menu, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import { CHAPTERS } from '../../data/chapters';

interface AtlasHeaderProps {
  activeChapterId: string;
  availableChapterCount?: number;
  onSelectChapter?: (chapterId: string) => void;
  walkMode?: boolean;
  onToggleWalkMode?: () => void;
  citadel3dActive?: boolean;
}

/**
 * Clean Japanese editorial top bar:
 * - Vermilion Hanko seal + GENESIS wordmark in Kaisei Tokumin
 * - Direct chapter navigation
 * - Walk Inside 3D Castle toggle + 3D / Motion / SFX accessibility controls
 */
export function AtlasHeader({
  activeChapterId,
  availableChapterCount = CHAPTERS.length,
  onSelectChapter,
  walkMode = false,
  onToggleWalkMode,
  citadel3dActive = false,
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
        background: 'rgba(11, 10, 14, 0.86)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(212, 166, 90, 0.2)',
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
        {/* Brand Crest with Traditional Vermilion Hanko Seal */}
        <a
          href="#prologue"
          onClick={(e) => {
            e.preventDefault();
            handleNav('prologue');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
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
              background: 'rgba(201, 64, 56, 0.18)',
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
          <span style={{ whiteSpace: 'nowrap' }}>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-crest)',
                fontWeight: 800,
                fontSize: '1.08rem',
                letterSpacing: '0.14em',
                color: 'var(--text-primary)',
                lineHeight: 1.05,
              }}
            >
              GENESIS
            </span>
          </span>
        </a>

        {/* Desktop Chapter Links */}
        <nav aria-label="Primary chapter atlas" className="atlas-desktop-nav">
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.2rem',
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
                      padding: '0.32rem 0.52rem',
                      borderRadius: '2px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.82rem',
                      fontWeight: isActive ? 700 : 500,
                      textDecoration: 'none',
                      color: isActive ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                      borderBottom: isActive
                        ? '1px solid var(--accent-vermilion)'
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

        {/* Minimal Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
          {citadel3dActive && onToggleWalkMode && (
            <button
              type="button"
              onClick={onToggleWalkMode}
              aria-pressed={walkMode}
              aria-label={walkMode ? 'Exit 3D free walk' : 'Walk inside 3D castle'}
              title={walkMode ? 'Exit 3D free walk' : 'Walk inside 3D castle'}
              className={`btn-anime ${walkMode ? 'btn-anime--primary' : 'btn-anime--gold'}`}
              style={{
                minHeight: '34px',
                padding: '0.3rem 0.6rem',
                fontSize: '0.76rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <Footprints size={14} aria-hidden="true" />
              <span className="atlas-btn-label">{walkMode ? 'Exit Walk' : 'Walk Inside'}</span>
            </button>
          )}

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
                  : 'Enable 3D Castle'
            }
            className="btn-anime btn-anime--ghost"
            style={{
              minHeight: '34px',
              padding: '0.3rem 0.55rem',
              fontSize: '0.75rem',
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
            className="btn-anime btn-anime--ghost"
            style={{
              minHeight: '34px',
              padding: '0.3rem 0.55rem',
              fontSize: '0.75rem',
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
            className="btn-anime btn-anime--ghost"
            style={{
              minHeight: '34px',
              padding: '0.3rem 0.55rem',
              fontSize: '0.75rem',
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
            className="btn-anime btn-anime--ghost atlas-menu-btn"
            style={{ minHeight: '34px', padding: '0.3rem 0.55rem' }}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Responsive Index Drawer */}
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
              background: 'var(--surface-sumi-strong)',
              borderBottom: '1px solid var(--border-wood)',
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
                    borderRadius: '2px',
                    textDecoration: 'none',
                    background:
                      activeChapterId === ch.id
                        ? 'rgba(201, 64, 56, 0.16)'
                        : 'rgba(24, 20, 28, 0.72)',
                    border:
                      activeChapterId === ch.id
                        ? '1px solid rgba(201, 64, 56, 0.65)'
                        : '1px solid var(--border-subtle)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.72rem',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {ch.kanjiSeal} · {ch.location}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.94rem',
                      fontWeight: 700,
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
        .atlas-btn-label { display: none; }
        @media (min-width: 720px) {
          .atlas-btn-label { display: inline; }
        }
        @media (min-width: 1180px) {
          .atlas-desktop-nav { display: block; }
          .atlas-menu-btn { display: none; }
        }
      `}</style>
    </header>
  );
}
