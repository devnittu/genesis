import { useEffect, useState } from 'react';
import { Bell, ChevronDown, Handshake, Lock, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CastleRoomId } from '../../controllers/castleRooms';
import { useMotionPreferences } from '../../controllers/MotionPreferencesContext';
import { useSoundFx } from '../../controllers/useSoundFx';
import { CHAPTERS } from '../../data/chapters';
import {
  ARCHIVE_FAQS,
  CODEX_RULES,
  EVENT_INFO,
  HACKATHON_DOMAINS,
  PRIZE_TIERS,
  SPONSOR_PLACEHOLDERS,
} from '../../data/eventData';
import { SponsorEnquiryForm } from '../forms/SponsorEnquiryForm';
import { SenaCharacter } from './SenaCharacter';

interface RoomInspectorSheetProps {
  openRoom: CastleRoomId | 'lounge' | 'all' | null;
  selectedDomainIdx?: number;
  onClose: () => void;
  onNavigateRoom: (roomId: CastleRoomId) => void;
  onRingBell?: () => void;
}

/**
 * Focused Japanese Washi-and-Sumi inspection drawer opened when clicking a 3D castle object,
 * "Inspect Room", or "Event Ledger". Keeps the 3D world free of permanent clutter.
 */
export function RoomInspectorSheet({
  openRoom,
  selectedDomainIdx = 0,
  onClose,
  onNavigateRoom,
  onRingBell,
}: RoomInspectorSheetProps) {
  const { reducedMotion } = useMotionPreferences();
  const { playChime } = useSoundFx();
  const [domainId, setDomainId] = useState<string>(
    HACKATHON_DOMAINS[selectedDomainIdx]?.id ?? HACKATHON_DOMAINS[0].id
  );
  const [previewAward2, setPreviewAward2] = useState<'Best UI/UX' | 'Best Open Innovation'>(
    'Best UI/UX'
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(ARCHIVE_FAQS[0].id);

  useEffect(() => {
    const pick = HACKATHON_DOMAINS[selectedDomainIdx];
    if (pick) setDomainId(pick.id);
  }, [selectedDomainIdx, openRoom]);

  useEffect(() => {
    if (!openRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openRoom, onClose]);

  const activeChapter =
    openRoom && openRoom !== 'all' && openRoom !== 'lounge'
      ? CHAPTERS.find((c) => c.id === openRoom) ?? CHAPTERS[0]
      : null;

  const dialogTitle =
    openRoom === 'lounge'
      ? 'Team Discussion & Tea Lounge'
      : activeChapter
        ? activeChapter.title
        : 'Genesis — All Event Facts';

  return (
    <AnimatePresence>
      {openRoom && (
        <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label={dialogTitle}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            top: 'calc(var(--header-height) + 0.75rem)',
            right: '0.75rem',
            bottom: '4.6rem',
            width: 'min(520px, calc(100vw - 1.5rem))',
            zIndex: 'var(--z-overlay)',
            background: 'rgba(13, 11, 16, 0.94)',
            border: '1px solid var(--border-wood)',
            borderLeft: '2px solid var(--accent-vermilion)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderRadius: '3px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.75)',
          }}
        >
          {/* Sheet Header */}
          <div
            style={{
              padding: '0.95rem 1.2rem',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div>
              <div className="chapter-code" style={{ fontSize: '0.7rem' }}>
                {openRoom === 'lounge'
                  ? '茶室 · CHASHITSU TEAM AREA'
                  : activeChapter
                    ? `${activeChapter.kanjiSeal} · ${activeChapter.location}`
                    : '創生 · COMPLETE EVENT LEDGER'}
              </div>
              <h2
                style={{
                  margin: '0.15rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                }}
              >
                {dialogTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close inspection panel"
              className="btn-anime btn-anime--ghost"
              style={{ minHeight: '36px', padding: '0.35rem 0.65rem' }}
            >
              <X size={16} aria-hidden="true" />
              Close
            </button>
          </div>

          {/* Scrollable Body */}
          <div style={{ padding: '1.1rem 1.2rem', overflowY: 'auto', display: 'grid', gap: '1.15rem' }}>
            {/* Sena Compact Cameo Line */}
            {activeChapter && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '92px 1fr',
                  gap: '0.85rem',
                  alignItems: 'center',
                  paddingBottom: '0.95rem',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <SenaCharacter
                  pose={activeChapter.senaPose}
                  height="118px"
                  enableParallax={false}
                  eager={false}
                />
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  <strong
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      color: 'var(--accent-gold-bright)',
                      marginBottom: '0.2rem',
                    }}
                  >
                    Sena Mizuki
                  </strong>
                  “{activeChapter.senaDialogue}”
                </p>
              </div>
            )}

            {/* TEAM DISCUSSION LOUNGE */}
            {openRoom === 'lounge' && (
              <section aria-label="Team Discussion Lounge">
                <div className="chapter-code" style={{ fontSize: '0.72rem', marginBottom: '0.45rem' }}>
                  Team Strategy Area · Chashitsu
                </div>
                <p style={{ margin: '0 0 0.85rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  You are seated at the low lacquered <em>Chabudai</em> tea table inside Genesis
                  Castle. Use <strong>W / A / S / D</strong> or press <strong>Space</strong> to
                  stand back up anytime.
                </p>
                <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Squad Composition</span>
                  <span style={{ color: 'var(--text-secondary)' }}>[ORGANISER TO CONFIRM]</span>
                </div>
                <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Team Dashboard &amp; Live Chat</span>
                  <span className="hanko-seal hanko-seal--placeholder">Future Scope</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.9rem' }}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoom('domains')}
                    className="btn-anime btn-anime--gold"
                  >
                    Visit Domain Shrines
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateRoom('prizes')}
                    className="btn-anime btn-anime--ghost"
                  >
                    Inspect ₹60,000 Vault
                  </button>
                </div>
              </section>
            )}

            {/* PROLOGUE / CALLING */}
            {(openRoom === 'prologue' || openRoom === 'calling' || openRoom === 'all') && (
              <section aria-label="Event Overview">
                <div className="chapter-code" style={{ fontSize: '0.72rem', marginBottom: '0.45rem' }}>
                  Confirmed Event Snapshot
                </div>
                <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Event Name</span>
                  <strong>{EVENT_INFO.displayTitle}</strong>
                </div>
                <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Total Prize Pool</span>
                  <strong style={{ color: 'var(--accent-gold-bright)' }}>
                    {EVENT_INFO.prizePoolFormatted}
                  </strong>
                </div>
                <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Timeline &amp; Registration</span>
                  <strong>COMING SOON</strong>
                </div>
                <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Dates &amp; Venue</span>
                  <span style={{ color: 'var(--text-secondary)' }}>[ORGANISER TO CONFIRM]</span>
                </div>
              </section>
            )}

            {/* DOMAINS */}
            {(openRoom === 'domains' || openRoom === 'all') && (
              <section aria-label="Worlds of Innovation Domains">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.55rem',
                  }}
                >
                  <span className="chapter-code" style={{ fontSize: '0.72rem' }}>
                    Hackathon Domains
                  </span>
                  <span className="hanko-seal hanko-seal--placeholder">[ORGANISER TO CONFIRM]</span>
                </div>
                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  {HACKATHON_DOMAINS.map((d) => {
                    const active = d.id === domainId;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setDomainId(d.id);
                          playChime(740);
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '0.7rem 0.85rem',
                          borderRadius: '2px',
                          cursor: 'pointer',
                          background: active
                            ? 'rgba(201, 64, 56, 0.16)'
                            : 'rgba(243, 237, 225, 0.04)',
                          border: active
                            ? '1px solid rgba(201, 64, 56, 0.65)'
                            : '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                          {d.inWorldIsland} — {d.officialTitle}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                          {d.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* PRIZES (₹60,000) */}
            {(openRoom === 'prizes' || openRoom === 'all') && (
              <section aria-label="Treasury Prize Breakdown">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '0.5rem',
                  }}
                >
                  <span className="chapter-code" style={{ fontSize: '0.72rem' }}>
                    Confirmed Treasury Breakdown
                  </span>
                  <strong
                    style={{
                      fontFamily: 'var(--font-crest)',
                      fontSize: '1.45rem',
                      color: 'var(--accent-gold-bright)',
                    }}
                  >
                    {EVENT_INFO.prizePoolFormatted}
                  </strong>
                </div>

                {PRIZE_TIERS.map((tier) => {
                  const isConfigurable = tier.status === 'configurable';
                  return (
                    <div key={tier.id} className="ledger-row">
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <strong style={{ fontFamily: 'var(--font-display)' }}>
                          {isConfigurable
                            ? `${tier.title} (Preview: ${previewAward2})`
                            : tier.title}
                        </strong>
                        <strong style={{ color: 'var(--accent-gold-bright)' }}>
                          {tier.amountFormatted}
                        </strong>
                      </div>
                      <p style={{ margin: '0.2rem 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {tier.note}
                      </p>
                      {isConfigurable && (
                        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.5rem' }}>
                          {EVENT_INFO.secondSpecialAwardOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={previewAward2 === opt}
                              onClick={() => {
                                setPreviewAward2(opt);
                                playChime(698.46);
                              }}
                              className={`btn-anime ${
                                previewAward2 === opt ? 'btn-anime--gold' : 'btn-anime--ghost'
                              }`}
                              style={{ minHeight: '30px', padding: '0.18rem 0.6rem', fontSize: '0.74rem' }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* CODEX */}
            {(openRoom === 'codex' || openRoom === 'all') && (
              <section aria-label="The Codex Guidelines">
                <div className="chapter-code" style={{ fontSize: '0.72rem', marginBottom: '0.4rem' }}>
                  Codex Rules [ORGANISER TO CONFIRM]
                </div>
                {CODEX_RULES.map((rule) => (
                  <div key={rule.id} className="ledger-row">
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                      {rule.title}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      {rule.detail}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {/* COUNTDOWN */}
            {(openRoom === 'countdown' || openRoom === 'all') && (
              <section aria-label="Timeline Status">
                <div
                  style={{
                    padding: '0.85rem',
                    border: '1px solid var(--border-wood)',
                    background: 'rgba(212, 166, 90, 0.08)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.6rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <Bell size={18} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                        TIMELINE COMING SOON
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {EVENT_INFO.status.dates}
                      </div>
                    </div>
                  </div>
                  {onRingBell && (
                    <button
                      type="button"
                      onClick={onRingBell}
                      className="btn-anime btn-anime--gold"
                      style={{ minHeight: '34px', padding: '0.25rem 0.65rem', fontSize: '0.76rem' }}
                    >
                      Ring Bell
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* ALLIANCE & SPONSOR FORM */}
            {(openRoom === 'alliance' || openRoom === 'all') && (
              <section aria-label="Sponsors and Enquiry">
                <div className="chapter-code" style={{ fontSize: '0.72rem', marginBottom: '0.4rem' }}>
                  Sponsorship Tiers [ORGANISER TO CONFIRM]
                </div>
                {SPONSOR_PLACEHOLDERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="ledger-row"
                    style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}
                  >
                    <span>{tier.tierName}</span>
                    <span className="hanko-seal hanko-seal--placeholder">{tier.statusLabel}</span>
                  </div>
                ))}
                <div style={{ marginTop: '0.9rem' }}>
                  <SponsorEnquiryForm />
                </div>
              </section>
            )}

            {/* ARCHIVE FAQ */}
            {(openRoom === 'archive' || openRoom === 'all') && (
              <section aria-label="Frequently Asked Questions">
                <div className="chapter-code" style={{ fontSize: '0.72rem', marginBottom: '0.4rem' }}>
                  Archive FAQ
                </div>
                {ARCHIVE_FAQS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="ledger-row" style={{ paddingBlock: '0.35rem' }}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => {
                          setOpenFaqId(isOpen ? null : item.id);
                          playChime(523.25);
                        }}
                        style={{
                          width: '100%',
                          background: 'none',
                          border: 'none',
                          padding: '0.45rem 0',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.6rem',
                          textAlign: 'left',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          fontSize: '0.94rem',
                        }}
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          size={15}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 180ms ease',
                          }}
                        />
                      </button>
                      {isOpen && (
                        <p style={{ margin: '0.2rem 0 0.45rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* FINALE */}
            {(openRoom === 'finale' || openRoom === 'all') && (
              <section aria-label="Registration Status">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <button type="button" disabled aria-disabled="true" className="btn-anime btn-anime--primary">
                    <Lock size={15} aria-hidden="true" />
                    Registration Coming Soon
                  </button>
                  {openRoom !== 'all' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigateRoom('alliance')}
                        className="btn-anime btn-anime--gold"
                      >
                        <Handshake size={15} aria-hidden="true" />
                        Sponsor Enquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateRoom('prologue');
                        }}
                        className="btn-anime btn-anime--ghost"
                      >
                        <RotateCcw size={15} aria-hidden="true" />
                        Return to Gate
                      </button>
                    </>
                  )}
                </div>
              </section>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
