import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { DOMAINS } from '../data/genesisData';

interface RegisterModalProps {
  isOpen: boolean;
  initialDomain?: string;
  initialSquadSummary?: string;
  onClose: () => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  isOpen,
  initialDomain,
  initialSquadSummary,
  onClose,
}) => {
  const [squadName, setSquadName] = useState('');
  const [leadName, setLeadName] = useState('');
  const [email, setEmail] = useState('');
  const [domain, setDomain] = useState(initialDomain || DOMAINS[0].id);
  const [squadSize, setSquadSize] = useState('4');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (initialDomain) setDomain(initialDomain);
  }, [initialDomain]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!squadName.trim() || !leadName.trim() || !email.trim()) return;
    const hash = (
      Array.from(squadName + email).reduce(
        (acc, ch) => ((acc * 31 + ch.charCodeAt(0)) >>> 0) % 100000,
        7
      ) % 10000
    )
      .toString()
      .padStart(4, '0');
    setSubmittedCode(`GNS-2026-${hash}`);
  };

  const resetAndClose = () => {
    setSubmittedCode(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="register-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-lg"
        >
          <motion.div
            key="register-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full sm:max-w-lg bg-[var(--bg-void)]/95 border border-[var(--border-strong)] sm:rounded-sm p-6 sm:p-8 max-h-[92vh] overflow-y-auto shadow-2xl"
          >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close registration dialog"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-fg)] rounded-sm cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submittedCode ? (
          <div className="py-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-[var(--border-strong)] font-tech text-xs">
              <CheckCircle2 className="w-4 h-4" />
              REGISTERED
            </div>
            <h3 id="register-modal-title" className="type-h2 text-2xl sm:text-3xl">
              Squad Pass Reserved
            </h3>
            <p className="type-body">
              Squad <strong>{squadName}</strong> ({squadSize} builders) is queued for GENESIS 1.0
              updates at <span className="underline">{email}</span>.
            </p>
            <div className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-deep)] flex items-center justify-between">
              <div>
                <div className="font-tech text-[11px]">PROVISIONAL PASS ID</div>
                <div className="font-display font-bold text-xl tracking-wider mt-0.5">
                  {submittedCode}
                </div>
              </div>
              <span className="font-jp-editorial font-black text-sm">創世登録済</span>
            </div>
            <button type="button" onClick={resetAndClose} className="btn-genesis-primary w-full">
              Return to Experience
            </button>
          </div>
        ) : (
          <div>
            <div className="font-tech text-xs mb-2">REGISTRATION</div>
            <h3 id="register-modal-title" className="type-h2 text-2xl sm:text-3xl mb-2">
              Register Squad
            </h3>
            <p className="type-support mb-5">
              {initialSquadSummary
                ? `Configured Roster: ${initialSquadSummary}`
                : 'Reserve your squad slot and receive timeline updates first.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="squadName" className="block font-tech text-[11px] mb-1.5">
                  SQUAD NAME
                </label>
                <input
                  id="squadName"
                  required
                  value={squadName}
                  onChange={(e) => setSquadName(e.target.value)}
                  placeholder="e.g. Shibuya Kernel"
                  className="w-full h-11 px-3.5 bg-[var(--bg-input)] border border-[var(--border-hairline)] focus:border-[var(--border-strong)] outline-none text-[var(--text-primary)] text-sm rounded-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="leadName" className="block font-tech text-[11px] mb-1.5">
                    SQUAD LEAD
                  </label>
                  <input
                    id="leadName"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-3.5 bg-[var(--bg-input)] border border-[var(--border-hairline)] focus:border-[var(--border-strong)] outline-none text-[var(--text-primary)] text-sm rounded-sm"
                  />
                </div>
                <div>
                  <label htmlFor="squadSize" className="block font-tech text-[11px] mb-1.5">
                    SQUAD SIZE
                  </label>
                  <select
                    id="squadSize"
                    value={squadSize}
                    onChange={(e) => setSquadSize(e.target.value)}
                    className="w-full h-11 px-3 bg-[var(--bg-input)] border border-[var(--border-hairline)] focus:border-[var(--border-strong)] outline-none text-[var(--text-primary)] text-sm rounded-sm"
                  >
                    <option value="1">Solo (Matchmaking)</option>
                    <option value="2">2 Builders</option>
                    <option value="3">3 Builders</option>
                    <option value="4">4 Builders</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="leadEmail" className="block font-tech text-[11px] mb-1.5">
                  CONTACT EMAIL
                </label>
                <input
                  id="leadEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="lead@domain.dev"
                  className="w-full h-11 px-3.5 bg-[var(--bg-input)] border border-[var(--border-hairline)] focus:border-[var(--border-strong)] outline-none text-[var(--text-primary)] text-sm rounded-sm"
                />
              </div>

              <div>
                <label htmlFor="domainSelect" className="block font-tech text-[11px] mb-1.5">
                  PRIMARY DOMAIN
                </label>
                <select
                  id="domainSelect"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full h-11 px-3 bg-[var(--bg-input)] border border-[var(--border-hairline)] focus:border-[var(--border-strong)] outline-none text-[var(--text-primary)] text-sm rounded-sm"
                >
                  {DOMAINS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.index} — {d.title}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn-genesis-primary w-full mt-2">
                Lock Provisional Slot
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
