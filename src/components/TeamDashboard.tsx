import React, { useState } from 'react';
import { Calendar, CheckCircle2, FileUp, Lock, MapPin, QrCode, ShieldCheck, X } from 'lucide-react';

interface TeamDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPartner: () => void;
  onNavigate?: (id: string) => void;
}

/**
 * 4 distinct mini anime-idol character portraits (original SVG illustrations)
 * so every squad member has a unique, stylized Japanese idol/cyber look.
 */
const MiniAnimeIdol: React.FC<{ variant: number }> = ({ variant }) => {
  if (variant === 0) {
    // Aarav — Gold/Crimson Team Lead with visor headband
    return (
      <svg viewBox="0 0 120 130" className="h-full w-full">
        <defs>
          <linearGradient id="bg0" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
        </defs>
        <rect width="120" height="130" fill="url(#bg0)" />
        {/* Jacket */}
        <path d="M18,130 C22,98 40,92 60,92 C80,92 98,98 102,130 Z" fill="#0F172A" stroke="#F4A933" strokeWidth="2" />
        <path d="M52,92 L60,114 L68,92" fill="#DC2626" />
        {/* Neck & Face */}
        <rect x="53" y="76" width="14" height="18" rx="5" fill="#FDE6D2" />
        <ellipse cx="60" cy="56" rx="22" ry="25" fill="#FDE6D2" />
        {/* Spiky Navy Hair */}
        <path d="M35,54 C32,30 50,18 64,20 C82,22 90,36 85,56 C82,42 74,36 60,38 C46,38 39,46 35,54 Z" fill="#1E293B" />
        <path d="M44,32 L38,18 L52,26 L62,14 L70,26 L84,20 L78,34 Z" fill="#0F172A" />
        {/* Gold Cyber Visor Band */}
        <rect x="41" y="34" width="38" height="6" rx="3" fill="#F4A933" />
        {/* Anime Eyes */}
        <ellipse cx="50" cy="56" rx="4" ry="5" fill="#0F172A" />
        <ellipse cx="70" cy="56" rx="4" ry="5" fill="#0F172A" />
        <circle cx="48.5" cy="54.5" r="1.5" fill="#38BDF8" />
        <circle cx="68.5" cy="54.5" r="1.5" fill="#38BDF8" />
        <path d="M54,68 Q60,72 66,68" fill="none" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 1) {
    // Diya — Aqua/Cream Bob-Hair Idol with round glasses
    return (
      <svg viewBox="0 0 120 130" className="h-full w-full">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E2630" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect width="120" height="130" fill="url(#bg1)" />
        <path d="M20,130 C24,98 42,92 60,92 C78,92 96,98 100,130 Z" fill="#FAF4E8" stroke="#38BDF8" strokeWidth="2" />
        <path d="M48,92 L60,110 L72,92" fill="#0284C7" />
        <rect x="53" y="76" width="14" height="18" rx="5" fill="#FAD7C4" />
        {/* Bob Hair Back */}
        <path d="M32,52 C30,24 48,16 60,16 C74,16 90,26 88,54 L90,82 L30,82 Z" fill="#312E81" />
        <ellipse cx="60" cy="56" rx="21" ry="24" fill="#FAD7C4" />
        {/* Bangs */}
        <path d="M38,48 C44,32 76,32 82,48 C74,40 66,44 60,38 C54,44 46,40 38,48 Z" fill="#312E81" />
        {/* Eyes & Round Glasses */}
        <ellipse cx="50" cy="57" rx="3.8" ry="4.6" fill="#0F172A" />
        <ellipse cx="70" cy="57" rx="3.8" ry="4.6" fill="#0F172A" />
        <circle cx="49" cy="55.5" r="1.4" fill="#FFFFFF" />
        <circle cx="69" cy="55.5" r="1.4" fill="#FFFFFF" />
        <circle cx="50" cy="57" r="7.5" fill="none" stroke="#F4A933" strokeWidth="1.8" />
        <circle cx="70" cy="57" r="7.5" fill="none" stroke="#F4A933" strokeWidth="1.8" />
        <line x1="57.5" y1="57" x2="62.5" y2="57" stroke="#F4A933" strokeWidth="1.8" />
        <path d="M55,69 Q60,73 65,69" fill="none" stroke="#BE123C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 2) {
    // Rohan — Crimson/Neon Headphones Cyber Idol
    return (
      <svg viewBox="0 0 120 130" className="h-full w-full">
        <defs>
          <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#18181B" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
        </defs>
        <rect width="120" height="130" fill="url(#bg2)" />
        <path d="M18,130 C24,98 40,92 60,92 C80,92 96,98 102,130 Z" fill="#27272A" stroke="#EF4444" strokeWidth="2" />
        <rect x="53" y="76" width="14" height="18" rx="5" fill="#FDE6D2" />
        <ellipse cx="60" cy="56" rx="22" ry="24" fill="#FDE6D2" />
        {/* Silver-White Anime Hair */}
        <path d="M35,54 C33,26 52,16 64,18 C82,20 88,36 85,54 L76,40 L64,46 L54,38 L42,46 Z" fill="#E2E8F0" />
        {/* Headphones */}
        <path d="M34,56 A26,28 0 0,1 86,56" fill="none" stroke="#EF4444" strokeWidth="4" />
        <rect x="30" y="48" width="9" height="18" rx="4" fill="#09090B" stroke="#EF4444" strokeWidth="1.5" />
        <rect x="81" y="48" width="9" height="18" rx="4" fill="#09090B" stroke="#EF4444" strokeWidth="1.5" />
        {/* Eyes */}
        <ellipse cx="50" cy="57" rx="4" ry="4.5" fill="#7F1D1D" />
        <ellipse cx="70" cy="57" rx="4" ry="4.5" fill="#7F1D1D" />
        <circle cx="49" cy="55.5" r="1.4" fill="#FFFFFF" />
        <circle cx="69" cy="55.5" r="1.4" fill="#FFFFFF" />
        <path d="M55,69 L65,68" fill="none" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  // Kavya — Violet/Gold Ponytail Idol with Star Hairpin
  return (
    <svg viewBox="0 0 120 130" className="h-full w-full">
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E1035" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
      <rect width="120" height="130" fill="url(#bg3)" />
      {/* Ponytail */}
      <path d="M80,44 C98,48 104,76 92,102 C86,86 84,68 78,56 Z" fill="#4C1D95" />
      <path d="M20,130 C24,98 42,92 60,92 C78,92 96,98 100,130 Z" fill="#1E1B4B" stroke="#A855F7" strokeWidth="2" />
      <rect x="53" y="76" width="14" height="18" rx="5" fill="#FAD7C4" />
      <ellipse cx="60" cy="56" rx="21" ry="24" fill="#FAD7C4" />
      <path d="M36,52 C34,24 52,16 64,18 C80,20 86,34 84,52 C74,40 62,38 52,42 C44,44 39,48 36,52 Z" fill="#5B21B6" />
      {/* Gold Star Pin */}
      <circle cx="75" cy="36" r="4" fill="#FACC15" />
      <ellipse cx="50" cy="57" rx="4" ry="4.8" fill="#4C1D95" />
      <ellipse cx="70" cy="57" rx="4" ry="4.8" fill="#4C1D95" />
      <circle cx="49" cy="55.5" r="1.5" fill="#FFFFFF" />
      <circle cx="69" cy="55.5" r="1.5" fill="#FFFFFF" />
      <path d="M54,68 Q60,73 66,68" fill="none" stroke="#BE123C" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

const SQUAD_MEMBERS = [
  { id: 'GEN-104-01', name: 'Aarav Menon', badge: 'TEAM LEAD · 隊長', role: 'AI & ML Architect', accent: '#F4A933', variant: 0 },
  { id: 'GEN-104-02', name: 'Diya Kulkarni', badge: 'MEMBER 02 · 隊員', role: 'Full-Stack Engineer', accent: '#38BDF8', variant: 1 },
  { id: 'GEN-104-03', name: 'Rohan Nair', badge: 'MEMBER 03 · 隊員', role: 'Cybersecurity Lead', accent: '#EF4444', variant: 2 },
  { id: 'GEN-104-04', name: 'Kavya Sharma', badge: 'MEMBER 04 · 隊員', role: 'Systems & Pitch', accent: '#A855F7', variant: 3 },
];

const QUICK_PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'domains', label: 'Domains' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'organizers', label: 'Organizers' },
];

/**
 * Japanese-themed Team Dashboard with 4 mini anime-idol characters,
 * Japanese page navigation, Team Members, PPT Sharing, and QR Passes.
 */
export const TeamDashboard: React.FC<TeamDashboardProps> = ({
  isOpen,
  onClose,
  onOpenPartner,
  onNavigate,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [checkedInIds, setCheckedInIds] = useState<Record<string, boolean>>({
    'GEN-104-01': true,
  });

  if (!isOpen) return null;

  const activeMember = SQUAD_MEMBERS[selectedIdx];

  const handleJump = (pageId: string) => {
    onClose();
    if (onNavigate) onNavigate(pageId);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Genesis 1.0 Team Dashboard"
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[110] overflow-y-auto overscroll-contain bg-[#04050B] text-[#FAF4E8]"
    >
      <img
        src="/assets/jp_gallery/akiba_station_cafe.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,5,11,0.92) 0%, rgba(4,5,11,0.88) 45%, #04050B 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-10">
        {/* Top Bar with Japanese Page Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF4E8]/15 pb-5">
          <div>
            <p className="font-jp-brush text-xs tracking-[0.26em] text-[#F4A933]">
              部隊編成 · SQUAD 104 · CODE. CRAFT. GENESIS.
            </p>
            <h1 className="font-serif-editorial mt-1 text-3xl font-bold text-[#FAF4E8] sm:text-4xl">
              Team Dashboard
            </h1>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.16em]">
            {QUICK_PAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleJump(p.id)}
                className="text-[#FAF4E8]/70 hover:text-[#F4A933] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-[#FAF4E8]/30 px-4 py-1.5 text-[#FAF4E8] hover:border-[#F4A933] hover:text-[#F4A933] cursor-pointer"
            >
              Close
              <X className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>

        {/* 4 Mini Anime-Idol Squad Characters */}
        <div className="mt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-jp-brush text-sm tracking-[0.2em] text-[#F4A933]">
              隊員選択 · MINI SQUAD IDOLS (4 / 4)
            </p>
            <p className="font-sans-clean text-xs text-[#FAF4E8]/60">
              Select any character for QR Pass &amp; check-in status
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SQUAD_MEMBERS.map((m, idx) => {
              const active = idx === selectedIdx;
              const isChecked = !!checkedInIds[m.id];
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`group relative overflow-hidden border-b-2 pb-2.5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#F4A933] opacity-100'
                      : 'border-[#FAF4E8]/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="relative aspect-[12/13] w-full overflow-hidden">
                    <MiniAnimeIdol variant={m.variant} />
                    <span
                      className="absolute left-2 top-2 px-2 py-0.5 font-sans-clean text-[9px] font-extrabold uppercase tracking-[0.14em]"
                      style={{
                        backgroundColor: idx === 0 ? '#D63628' : 'rgba(4,5,11,0.82)',
                        color: '#FAF4E8',
                        border: `1px solid ${m.accent}`,
                      }}
                    >
                      {m.badge}
                    </span>
                  </div>
                  <p className="font-serif-editorial mt-2 text-base font-bold text-[#FAF4E8]">
                    {m.name}
                  </p>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#FAF4E8]/70">{m.role}</span>
                    <span className={isChecked ? 'text-[#38BDF8]' : 'text-[#FAF4E8]/50'}>
                      {isChecked ? 'QR OK' : 'Pending'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Split Editorial Area */}
        <div className="mt-8 grid gap-10 border-t border-[#FAF4E8]/15 pt-8 lg:grid-cols-12">
          {/* Left 7 cols: Active QR Pass + Challenge + PPT Sharing */}
          <div className="space-y-8 lg:col-span-7">
            <div className="flex flex-col gap-5 border-b border-[#FAF4E8]/15 pb-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-[#FAF4E8] p-2">
                  <QrCode className="h-20 w-20 text-[#04050B]" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="font-sans-clean text-[10px] font-bold uppercase tracking-[0.22em] text-[#F4A933]">
                    {activeMember.badge} · {activeMember.id}
                  </p>
                  <h2 className="font-serif-editorial mt-1 text-2xl font-bold text-[#FAF4E8]">
                    {activeMember.name}
                  </h2>
                  <p className="font-sans-clean mt-1 text-xs text-[#FAF4E8]/75">
                    QR Pass for arrival check-in and campus meal logging.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setCheckedInIds((p) => ({ ...p, [activeMember.id]: !p[activeMember.id] }))
                    }
                    className="mt-3 inline-flex items-center gap-1.5 border border-[#38BDF8]/50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#38BDF8] hover:bg-[#38BDF8]/10 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {checkedInIds[activeMember.id] ? 'Checked In (Toggle)' : 'Simulate QR Scan'}
                  </button>
                </div>
              </div>
            </div>

            <div className="border-b border-[#FAF4E8]/15 pb-7">
              <div className="flex items-center justify-between">
                <p className="font-jp-brush text-sm tracking-[0.18em] text-[#F4A933]">
                  課題 · PROBLEM STATEMENT
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EF4444]">
                  <Lock className="h-3.5 w-3.5" />
                  Locked
                </span>
              </div>
              <p className="font-sans-clean mt-2 text-sm text-[#FAF4E8]/80">
                Your challenge will appear here when the organisers release it on campus (13 March 2027).
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <p className="font-jp-brush text-sm tracking-[0.18em] text-[#38BDF8]">
                  発表資料 · PPT SHARING
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4A933]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Opens After Round 1
                </span>
              </div>
              <p className="font-sans-clean mt-2 text-sm text-[#FAF4E8]/75">
                Prepare a PPT or PPTX file up to 15 MB to submit after Round 1.
              </p>
              <label className="mt-4 flex cursor-pointer items-center justify-between border border-dashed border-[#FAF4E8]/30 px-4 py-3 text-xs text-[#FAF4E8]/80 hover:border-[#F4A933]">
                <span className="inline-flex items-center gap-2">
                  <FileUp className="h-4 w-4 text-[#F4A933]" />
                  {selectedFile ? `Ready: ${selectedFile}` : 'Select PPT / PPTX file (max 15 MB)'}
                </span>
                <input
                  type="file"
                  accept=".ppt,.pptx"
                  className="hidden"
                  onChange={(e) => setSelectedFile(e.target.files?.[0]?.name || null)}
                />
              </label>
            </div>
          </div>

          {/* Right 5 cols */}
          <div className="space-y-8 lg:col-span-5 lg:border-l lg:border-[#FAF4E8]/15 lg:pl-10">
            <div>
              <p className="font-jp-brush text-sm tracking-[0.18em] text-[#F4A933]">
                日時会場 · EVENT BRIEF
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A933]" />
                  <div>
                    <p className="font-bold text-[#FAF4E8]">13–14 March 2027</p>
                    <p className="text-xs text-[#FAF4E8]/65">Start time to be announced (IST)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
                  <div>
                    <p className="font-bold text-[#FAF4E8]">Global Academy of Technology</p>
                    <a
                      href="https://maps.google.com/?q=Global+Academy+of+Technology+RR+Nagar+Bengaluru+560098"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[#38BDF8] hover:underline"
                    >
                      RR Nagar, Bengaluru · Directions ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#FAF4E8]/15 pt-6">
              <p className="font-jp-brush text-sm tracking-[0.18em] text-[#D96B27]">
                お知らせ · UPDATES
              </p>
              <div className="mt-4 space-y-4 border-l border-[#FAF4E8]/20 pl-4 text-sm">
                <div>
                  <p className="font-semibold text-[#FAF4E8]">Team registration · 80 teams in total</p>
                  <p className="text-xs text-[#FAF4E8]/55">25 Dec 2026, 11:05 am IST</p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF4E8]">Problem statements revealed on campus</p>
                  <p className="text-xs text-[#FAF4E8]/55">25 Dec 2026, 11:05 am IST</p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF4E8]">Three domains · 24 hours · ₹60,000 in prizes</p>
                  <p className="text-xs text-[#FAF4E8]/55">25 Dec 2026, 11:05 am IST</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPartner();
                }}
                className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F4A933] hover:underline cursor-pointer"
              >
                Contact Organisers →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
