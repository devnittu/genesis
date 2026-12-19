export interface PrizeTier {
  id: string;
  rankLabel: string;
  title: string;
  amountInr: number;
  amountFormatted: string;
  status: 'confirmed' | 'configurable';
  note: string;
  inWorldName: string;
}

export interface DomainItem {
  id: string;
  code: string;
  inWorldIsland: string;
  officialTitle: string;
  description: string;
  isPlaceholder: boolean;
}

export interface CodexRule {
  id: string;
  category: string;
  title: string;
  detail: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder: boolean;
}

export interface SponsorPlaceholderTier {
  id: string;
  tierName: string;
  inWorldSeat: string;
  statusLabel: string;
  note: string;
}

export const EVENT_INFO = {
  name: 'GENESIS',
  displayTitle: 'Genesis',
  worldSubtitle: 'The First Loom',
  tagline: 'Forge working worlds from raw fragments.',
  status: {
    timeline: 'COMING SOON',
    registration: 'COMING SOON',
    venue: '[ORGANISER TO CONFIRM — Venue / Mode TBD]',
    dates: '[ORGANISER TO CONFIRM — Dates TBD]',
    contactEmail: '[ORGANISER EMAIL TO CONFIRM]',
    edition: '[EDITION / YEAR TO CONFIRM]',
  },
  prizePoolTotalInr: 60000,
  prizePoolFormatted: '₹60,000',
  secondSpecialAwardOptions: ['Best UI/UX', 'Best Open Innovation'] as const,
} as const;

export const PRIZE_TIERS: PrizeTier[] = [
  {
    id: 'first-place',
    rankLabel: '01 // APEX',
    title: 'First Place',
    amountInr: 25000,
    amountFormatted: '₹25,000',
    status: 'confirmed',
    note: 'Grand Zenith Award for overall technical depth, originality, and execution.',
    inWorldName: 'Crown Astrolabe',
  },
  {
    id: 'second-place',
    rankLabel: '02 // VANGUARD',
    title: 'Second Place',
    amountInr: 15000,
    amountFormatted: '₹15,000',
    status: 'confirmed',
    note: 'Runner-up honour for high-craft architecture and working prototype impact.',
    inWorldName: 'Twin Meridian',
  },
  {
    id: 'third-place',
    rankLabel: '03 // CATALYST',
    title: 'Third Place',
    amountInr: 10000,
    amountFormatted: '₹10,000',
    status: 'confirmed',
    note: 'Third-place distinction for standout execution within sprint constraints.',
    inWorldName: 'Brass Compass',
  },
  {
    id: 'social-impact',
    rankLabel: 'SPECIAL // 01',
    title: 'Best Social Impact',
    amountInr: 5000,
    amountFormatted: '₹5,000',
    status: 'confirmed',
    note: 'Awarded to the solution creating the strongest tangible human or community benefit.',
    inWorldName: 'Beacon Seam',
  },
  {
    id: 'special-configurable',
    rankLabel: 'SPECIAL // 02',
    title: 'Best UI/UX OR Best Open Innovation',
    amountInr: 5000,
    amountFormatted: '₹5,000',
    status: 'configurable',
    note: 'Final title pending organiser confirmation between Best UI/UX and Best Open Innovation.',
    inWorldName: 'Wildcard Prism',
  },
];

export const HACKATHON_DOMAINS: DomainItem[] = [
  {
    id: 'domain-1',
    code: 'ISLE-01',
    inWorldIsland: 'Aether Forge',
    officialTitle: 'Track 01 [ORGANISER TO CONFIRM]',
    description:
      'Official problem theme and domain brief pending confirmation from the Genesis organising team.',
    isPlaceholder: true,
  },
  {
    id: 'domain-2',
    code: 'ISLE-02',
    inWorldIsland: 'Kintsugi Commons',
    officialTitle: 'Track 02 [ORGANISER TO CONFIRM]',
    description:
      'Civic, social-impact, or sustainability track details will drop directly into this island once ratified.',
    isPlaceholder: true,
  },
  {
    id: 'domain-3',
    code: 'ISLE-03',
    inWorldIsland: 'Chronicle Engine',
    officialTitle: 'Track 03 [ORGANISER TO CONFIRM]',
    description:
      'Interactive craft, developer tooling, or AI-systems domain slot awaiting official problem statements.',
    isPlaceholder: true,
  },
  {
    id: 'domain-4',
    code: 'ISLE-04',
    inWorldIsland: 'Uncharted Horizon',
    officialTitle: 'Open Innovation [ORGANISER TO CONFIRM]',
    description:
      'Placeholder for an open-ended builder track. Exact eligibility and domain rules remain subject to organiser release.',
    isPlaceholder: true,
  },
];

export const CODEX_RULES: CodexRule[] = [
  {
    id: 'codex-eligibility',
    category: 'Eligibility',
    title: 'Participant Eligibility [ORGANISER TO CONFIRM]',
    detail:
      'Student / open-community eligibility criteria, institution verification, and age guidelines will be published by the Genesis organisers.',
    isPlaceholder: true,
  },
  {
    id: 'codex-team',
    category: 'Squads',
    title: 'Team Size & Composition [ORGANISER TO CONFIRM]',
    detail:
      'Minimum and maximum members per team (typically 2–4 builders) will be locked once registration opens.',
    isPlaceholder: true,
  },
  {
    id: 'codex-originality',
    category: 'Build Integrity',
    title: 'Original Sprint Work [ORGANISER TO CONFIRM]',
    detail:
      'Projects should be built freshly during Genesis using open or properly licensed dependencies. Exact code-freeze and submission rules pending confirmation.',
    isPlaceholder: true,
  },
  {
    id: 'codex-judging',
    category: 'Evaluation',
    title: 'Judging Criteria & Rubric [ORGANISER TO CONFIRM]',
    detail:
      'Weighting across technical execution, design craft, problem relevance, and demo clarity will be confirmed ahead of the event.',
    isPlaceholder: true,
  },
];

export const SPONSOR_PLACEHOLDERS: SponsorPlaceholderTier[] = [
  {
    id: 'tier-zenith',
    tierName: 'Title / Zenith Patron',
    inWorldSeat: 'Sovereign Arch',
    statusLabel: '[ORGANISER TO CONFIRM]',
    note: 'Lead partnership slot open for organisations empowering Genesis builders.',
  },
  {
    id: 'tier-meridian',
    tierName: 'Meridian Partner',
    inWorldSeat: 'Astrolabe Ring',
    statusLabel: '[ORGANISER TO CONFIRM]',
    note: 'Track sponsorship, API credits, hardware mentorship, or judging collaboration.',
  },
  {
    id: 'tier-community',
    tierName: 'Community Ally',
    inWorldSeat: 'Lantern Envoy',
    statusLabel: '[ORGANISER TO CONFIRM]',
    note: 'Student clubs, developer collectives, and ecosystem partners.',
  },
];

export const ARCHIVE_FAQS: FaqItem[] = [
  {
    id: 'faq-registration',
    question: 'When and where do registrations open for Genesis?',
    answer:
      'Registration is officially COMING SOON. No signup portal or form is open yet—official dates and links will appear here as soon as the organisers confirm them.',
    isPlaceholder: false,
  },
  {
    id: 'faq-prizes',
    question: 'What is the confirmed prize pool breakdown?',
    answer:
      'The confirmed total prize pool is ₹60,000: ₹25,000 (1st Place), ₹15,000 (2nd Place), ₹10,000 (3rd Place), ₹5,000 (Best Social Impact), and ₹5,000 for a second special award (currently pending confirmation between Best UI/UX or Best Open Innovation).',
    isPlaceholder: false,
  },
  {
    id: 'faq-schedule',
    question: 'What are the event dates, venue, and format?',
    answer:
      'COMING SOON — [ORGANISER TO CONFIRM]. The exact dates, duration, and offline/online/hybrid venue logistics have not been finalised yet.',
    isPlaceholder: true,
  },
  {
    id: 'faq-domains',
    question: 'Are the hackathon tracks and rules final?',
    answer:
      'Not yet — official tracks, team size limits, and judging guidelines currently display [ORGANISER TO CONFIRM] placeholders until released by the Genesis team.',
    isPlaceholder: true,
  },
  {
    id: 'faq-future',
    question: 'Will there be a team dashboard, PPT submission, or QR check-in here?',
    answer:
      'Those live event-operations features (team dashboard, round timer, problem release, PPT submission, organiser/jury portals, and QR check-in) are planned as future scope beyond V1.',
    isPlaceholder: false,
  },
];
