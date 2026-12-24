import React, { useState } from 'react';
import { CheckCircle2, Mail, X } from 'lucide-react';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({ isOpen, onClose }) => {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState('Title Patron');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !contactName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setOrgName('');
    setContactName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#05070E]/80 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full sm:max-w-lg bg-[#080C18] border border-[#38BDF8]/50 sm:rounded-sm p-6 sm:p-8 max-h-[92vh] overflow-y-auto text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close partner inquiry form"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center border border-white/20 hover:border-[#38BDF8] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#34D399]">
              <CheckCircle2 className="w-4 h-4" />
              INQUIRY RECEIVED
            </div>
            <h3 id="partner-modal-title" className="font-anime text-3xl">
              Thank You, {orgName}
            </h3>
            <p className="text-sm text-slate-300">
              Our organizing team will reach out to <span className="underline">{email}</span> regarding{' '}
              <strong>{tier}</strong> partnership for GENESIS 1.0.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-3 bg-[#38BDF8] text-[#05070E] font-display font-bold text-sm rounded-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="font-mono-tech text-xs text-[#38BDF8] tracking-widest">SPONSORSHIP</div>
            <h3 id="partner-modal-title" className="font-anime text-2xl sm:text-3xl">
              Partner With Us
            </h3>

            <div>
              <label htmlFor="partner-org" className="block font-mono-tech text-[11px] text-slate-300 mb-1">
                ORGANIZATION / COMPANY
              </label>
              <input
                id="partner-org"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Company or Organization name"
                className="w-full h-11 px-3 bg-[#05070E] border border-white/20 focus:border-[#38BDF8] outline-none text-sm rounded-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="partner-contact" className="block font-mono-tech text-[11px] text-slate-300 mb-1">
                  YOUR NAME
                </label>
                <input
                  id="partner-contact"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full name"
                  className="w-full h-11 px-3 bg-[#05070E] border border-white/20 focus:border-[#38BDF8] outline-none text-sm rounded-sm"
                />
              </div>
              <div>
                <label htmlFor="partner-tier" className="block font-mono-tech text-[11px] text-slate-300 mb-1">
                  PARTNERSHIP TIER
                </label>
                <select
                  id="partner-tier"
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="w-full h-11 px-3 bg-[#05070E] border border-white/20 focus:border-[#38BDF8] outline-none text-sm rounded-sm"
                >
                  <option value="Title Patron">Title Patron</option>
                  <option value="Domain Partner">Domain Partner</option>
                  <option value="Infra & Tooling Ally">Infra &amp; Tooling Ally</option>
                  <option value="Community Partner">Community Partner</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="partner-email" className="block font-mono-tech text-[11px] text-slate-300 mb-1">
                WORK EMAIL
              </label>
              <input
                id="partner-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full h-11 px-3 bg-[#05070E] border border-white/20 focus:border-[#38BDF8] outline-none text-sm rounded-sm"
              />
            </div>

            <div>
              <label htmlFor="partner-msg" className="block font-mono-tech text-[11px] text-slate-300 mb-1">
                HOW WOULD YOU LIKE TO COLLABORATE?
              </label>
              <textarea
                id="partner-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Track sponsorship, mentorship, hardware kits, cloud credits..."
                className="w-full p-3 bg-[#05070E] border border-white/20 focus:border-[#38BDF8] outline-none text-sm rounded-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#38BDF8] text-[#05070E] font-display font-bold text-sm rounded-sm cursor-pointer hover:brightness-110 inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Send Partnership Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
