export interface NavItem {
  id: string;
  index: string;
  label: string;
  jpLabel: string;
}

export interface DomainItem {
  id: string;
  index: string;
  title: string;
  jpTitle: string;
  summary: string;
  focusAreas: string[];
  desktopImg: string;
  mobileImg: string;
  imgAlt: string;
}

export interface PrizeTier {
  rank: string;
  title: string;
  jpTitle: string;
  amount: string;
  perks: string[];
  featured?: boolean;
}

export interface GuidelineItem {
  num: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CharacterEntry {
  id: string;
  slot: string;
  name: string;
  jpName: string;
  variant: string;
  role: string;
  jpRole: string;
  specialty: string;
  imageDesktop: string;
  imageMobile: string;
  author: string;
  sourceUrl: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', index: '01', label: 'Genesis', jpLabel: '創世' },
  { id: 'intro', index: '02', label: 'About', jpLabel: '概要' },
  { id: 'domains', index: '03', label: 'Domains', jpLabel: '領域' },
  { id: 'prizes', index: '04', label: 'Prizes', jpLabel: '賞金' },
  { id: 'guidelines', index: '05', label: 'Rules', jpLabel: '規約' },
  { id: 'timeline', index: '06', label: 'Timeline', jpLabel: '日程' },
  { id: 'sponsors', index: '07', label: 'Sponsors', jpLabel: '協賛' },
  { id: 'judges', index: '08', label: 'Judges', jpLabel: '審査' },
  { id: 'faq', index: '09', label: 'FAQ', jpLabel: '質問' },
  { id: 'multiverse', index: '10', label: 'Team', jpLabel: '部隊' },
  { id: 'register', index: '11', label: 'Register', jpLabel: '登録' },
];

export const INTRO_STATS = [
  { value: '36H', label: 'Build Window' },
  { value: '05', label: 'Domains' },
  { value: '$10,000', label: 'Prize Pool' },
  { value: '2–4', label: 'Per Squad' },
];

export const DOMAINS: DomainItem[] = [
  {
    id: 'autonomous-ai',
    index: '01',
    title: 'Autonomous AI',
    jpTitle: '自律知能',
    summary: 'Reasoning agents, local inference engines, and reliable human-in-the-loop tools.',
    focusAreas: ['Multi-Agent Systems', 'Edge Inference', 'Verification'],
    desktopImg: '/assets/environments/pexels_tokyo_neon_rain.webp',
    mobileImg: '/assets/backgrounds/pexels_shinjuku_alley_portrait-mobile.webp',
    imgAlt: 'Rain-soaked Tokyo neon street reflections at night',
  },
  {
    id: 'decentralized-infra',
    index: '02',
    title: 'Open Protocols',
    jpTitle: '分散基盤',
    summary: 'Verifiable computation, private identity primitives, and resilient peer networks.',
    focusAreas: ['Zero-Knowledge', 'Digital Identity', 'P2P Mesh'],
    desktopImg: '/assets/environments/pexels_fushimi_inari_night.webp',
    mobileImg: '/assets/backgrounds/pexels_tokyo_torii_portrait-mobile.webp',
    imgAlt: 'Fushimi Inari vermilion torii gate illuminated at night in Kyoto',
  },
  {
    id: 'cyber-resilience',
    index: '03',
    title: 'Cybersecurity',
    jpTitle: '零信頼防衛',
    summary: 'Runtime anomaly detection, sandboxing, and automated defense for critical systems.',
    focusAreas: ['Runtime Telemetry', 'Supply-Chain Security', 'Zero-Trust'],
    desktopImg: '/assets/backgrounds/pexels_tokyo_torii_portrait.webp',
    mobileImg: '/assets/backgrounds/pexels_tokyo_torii_portrait-mobile.webp',
    imgAlt: 'Tokyo skyscrapers framing a crimson torii gate at night',
  },
  {
    id: 'spatial-creative',
    index: '04',
    title: 'Spatial WebGL',
    jpTitle: '空間表現',
    summary: 'Real-time shaders, interactive 3D worlds, and expressive motion interfaces.',
    focusAreas: ['Three.js & WebGPU', 'Audio-Visuals', 'Motion Craft'],
    desktopImg: '/assets/environments/pexels_sakura_lantern_night.webp',
    mobileImg: '/assets/environments/pexels_sakura_lantern_night-mobile.webp',
    imgAlt: 'Japanese cherry blossoms illuminated by red lanterns at night',
  },
  {
    id: 'civic-open',
    index: '05',
    title: 'Civic & Open Hardware',
    jpTitle: '社会実装',
    summary: 'Practical urban, climate, and accessibility solutions built on open standards.',
    focusAreas: ['Urban Sensing', 'Accessibility', 'Open Hardware'],
    desktopImg: '/assets/environments/pexels_azumino_mist.webp',
    mobileImg: '/assets/environments/pexels_azumino_mist-mobile.webp',
    imgAlt: 'Misty mountain peaks in Azumino, Nagano, Japan',
  },
];

export const PRIZE_TIERS: PrizeTier[] = [
  {
    rank: '01',
    title: 'Grand Champion',
    jpTitle: '最優秀賞',
    amount: '$4,500',
    featured: true,
    perks: ['Direct industry mentorship', 'Cloud compute credits', 'Genesis 1.0 trophy'],
  },
  {
    rank: '02',
    title: 'First Runner-Up',
    jpTitle: '準優勝',
    amount: '$2,500',
    perks: ['Engineering office hours', 'Compute credits', 'Cohort priority invite'],
  },
  {
    rank: '03',
    title: 'Second Runner-Up',
    jpTitle: '第三位',
    amount: '$1,250',
    perks: ['Developer tooling licenses', 'Cloud credits', 'Community spotlight'],
  },
];

export const DOMAIN_BONUSES = [
  { title: 'Best in Each Domain (×5)', reward: '$350 each' },
  { title: 'Best 3D & Motion Craft', reward: 'Hardware Kit' },
  { title: 'Best Open-Source Repo', reward: 'Cloud Grant' },
];

export const GUIDELINES: GuidelineItem[] = [
  {
    num: '01',
    title: 'Squads of 2 to 4',
    detail: 'Compete in teams of 2–4 builders. Solo registrants are matched before kickoff.',
  },
  {
    num: '02',
    title: 'Original Sprint Code',
    detail: 'All core code and models must be built during the 36-hour hackathon.',
  },
  {
    num: '03',
    title: 'Working Live Demo',
    detail: 'Submit an accessible repository and present a 3-minute live prototype.',
  },
  {
    num: '04',
    title: 'Balanced Judging',
    detail: 'Scored equally on technical depth, originality, craft, and demo clarity.',
  },
  {
    num: '05',
    title: 'Respectful Conduct',
    detail: 'Maintain an inclusive venue and credit all third-party libraries or assets.',
  },
];

export const SPONSOR_TIERS = [
  {
    tier: 'Title Patron',
    jpTier: '冠協賛',
    slots: '1 Slot Open',
    description: 'Headline Genesis 1.0, keynote the opening, and anchor the grand prize.',
  },
  {
    tier: 'Domain Partners',
    jpTier: '領域協賛',
    slots: '5 Domain Slots',
    description: 'Sponsor a domain track, set a technical challenge, and appoint a judge.',
  },
  {
    tier: 'Infra Allies',
    jpTier: '技術支援',
    slots: 'Cloud & APIs',
    description: 'Provide compute credits, hardware kits, and on-site engineering mentors.',
  },
];

export const JUDGE_PILLARS = [
  {
    discipline: 'AI & Systems',
    jpDiscipline: '自律知能',
    status: 'Announcing Soon',
    criteria: 'Reasoning rigor, latency, and real-world reliability.',
  },
  {
    discipline: 'Security & Protocols',
    jpDiscipline: '零信頼基盤',
    status: 'Announcing Soon',
    criteria: 'Threat modeling, cryptography, and protocol resilience.',
  },
  {
    discipline: '3D & Spatial Craft',
    jpDiscipline: '空間表現',
    status: 'Announcing Soon',
    criteria: 'Shader performance, visual clarity, and responsiveness.',
  },
  {
    discipline: 'Product & Impact',
    jpDiscipline: '社会実装',
    status: 'Announcing Soon',
    criteria: 'Problem fit, accessibility, and real usability.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-can-join',
    question: 'Who can participate in Genesis 1.0?',
    answer: 'Students, engineers, designers, and builders aged 18+ across all experience levels.',
  },
  {
    id: 'entry-fee',
    question: 'Is there any entry fee?',
    answer: 'No. Genesis 1.0 is completely free for all accepted squads.',
  },
  {
    id: 'ip-rights',
    question: 'Who owns the code we build?',
    answer: 'Your squad keeps 100% ownership of everything created during the hackathon.',
  },
  {
    id: 'hardware-ai',
    question: 'Can we use open-source libraries or public APIs?',
    answer: 'Yes, provided your core product is built fresh during the 36-hour sprint and credited.',
  },
  {
    id: 'schedule-tba',
    question: 'When will the full timeline be released?',
    answer: 'Exact dates and hourly milestones are Coming Soon and will be sent to registered squads first.',
  },
];

export const CHARACTERS: CharacterEntry[] = [
  {
    id: 'aoto-shine',
    slot: '01',
    name: 'Aoto',
    jpName: '青翔・零式',
    variant: 'Suit · Glasses',
    role: 'Systems Architect',
    jpRole: '基盤設計士',
    specialty: 'Distributed Infra & Core APIs',
    imageDesktop: '/assets/anime/male_aoto_shine.webp',
    imageMobile: '/assets/anime/male_aoto_shine-mobile.webp',
    author: 'Noraneko Games',
    sourceUrl: 'https://noranekogames.itch.io/aoto',
  },
  {
    id: 'sora-casual',
    slot: '02',
    name: 'Sora',
    jpName: '宙・夜行',
    variant: 'Street Hoodie',
    role: '3D & Motion Lead',
    jpRole: '空間表現技師',
    specialty: 'WebGL Shaders & GSAP Motion',
    imageDesktop: '/assets/anime/male_sora_casual.webp',
    imageMobile: '/assets/anime/male_sora_casual-mobile.webp',
    author: 'Noraneko Games',
    sourceUrl: 'https://noranekogames.itch.io/sora-newstyle-free-to-use-sprite',
  },
  {
    id: 'sora-uniform',
    slot: '03',
    name: 'Ren',
    jpName: '蓮・学ラン',
    variant: 'Winter Gakuran',
    role: 'AI & Model Engineer',
    jpRole: '自律知能担当',
    specialty: 'Inference & Agent Pipelines',
    imageDesktop: '/assets/anime/male_sora_uniform.webp',
    imageMobile: '/assets/anime/male_sora_uniform-mobile.webp',
    author: 'Noraneko Games',
    sourceUrl: 'https://noranekogames.itch.io/sora-newstyle-free-to-use-sprite',
  },
  {
    id: 'aoto-calm',
    slot: '04',
    name: 'Kaito',
    jpName: '海斗・参謀',
    variant: 'Unmasked Suit',
    role: 'Security & Demo Lead',
    jpRole: '零信頼防衛士',
    specialty: 'Zero-Trust Audit & Pitch',
    imageDesktop: '/assets/anime/male_aoto_calm.webp',
    imageMobile: '/assets/anime/male_aoto_calm-mobile.webp',
    author: 'Noraneko Games',
    sourceUrl: 'https://noranekogames.itch.io/aoto',
  },
];
