export type SenaPose = 'idle' | 'draw' | 'slash' | 'speak' | 'welcome';

export interface ChapterMeta {
  index: number;
  code: string;
  id: string;
  title: string;
  shortTitle: string;
  location: string;
  senaPose: SenaPose;
  senaDialogue: string;
  sceneImage: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 1,
    code: 'CH.01',
    id: 'prologue',
    title: 'Prologue: The First Spark',
    shortTitle: 'Prologue',
    location: 'Observatory Rim',
    senaPose: 'draw',
    senaDialogue:
      'Before any world exists, there is only a quiet seam across the ink sea. Draw the Prism-Edge and unveil Genesis.',
    sceneImage: '/assets/scenes/observatory-rim.webp',
  },
  {
    index: 2,
    code: 'CH.02',
    id: 'calling',
    title: 'The Calling',
    shortTitle: 'Calling',
    location: 'Threshold Archway',
    senaPose: 'speak',
    senaDialogue:
      'You arrived as a Seeder—a builder who refuses to leave ideas unpainted. Here inside The First Loom, prototypes become worlds.',
    sceneImage: '/assets/scenes/observatory-rim.webp',
  },
  {
    index: 3,
    code: 'CH.03',
    id: 'domains',
    title: 'Worlds of Innovation',
    shortTitle: 'Domains',
    location: 'Horizon Astrolabe',
    senaPose: 'speak',
    senaDialogue:
      'Four island constellations anchor the horizon. Their official track briefs stay sealed as Dormant Monoliths until the council confirms them.',
    sceneImage: '/assets/scenes/observatory-rim.webp',
  },
  {
    index: 4,
    code: 'CH.04',
    id: 'prizes',
    title: 'Treasure Vault',
    shortTitle: 'Prizes',
    location: 'The Gilded Chamber',
    senaPose: 'welcome',
    senaDialogue:
      'Inside the Gilded Chamber, ₹60,000 stands forged across five honours—three zenith placements and two special-craft distinctions.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 5,
    code: 'CH.05',
    id: 'codex',
    title: 'The Codex',
    shortTitle: 'Codex',
    location: 'Tablet Hall',
    senaPose: 'idle',
    senaDialogue:
      'Every sanctuary runs on fair craft. Review the guideline tablets here—places marked [ORGANISER TO CONFIRM] stay open for final council seal.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 6,
    code: 'CH.06',
    id: 'countdown',
    title: 'Countdown',
    shortTitle: 'Timeline',
    location: 'Halted Chronometer',
    senaPose: 'idle',
    senaDialogue:
      'The Celestial Chronometer rests in calibrated stillness. Rather than inventing false hours, the schedule stays honestly marked COMING SOON.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 7,
    code: 'CH.07',
    id: 'alliance',
    title: 'The Alliance',
    shortTitle: 'Alliance',
    location: 'Council Atrium',
    senaPose: 'speak',
    senaDialogue:
      'Great worlds rise with allies. Organisations wishing to empower Genesis builders may dispatch an enquiry straight from this atrium.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 8,
    code: 'CH.08',
    id: 'archive',
    title: 'The Archive',
    shortTitle: 'FAQ',
    location: 'Lantern Library',
    senaPose: 'speak',
    senaDialogue:
      'Every frequent question rests indexed in the Lantern Library—separating confirmed Genesis facts from upcoming organiser announcements.',
    sceneImage: '/assets/scenes/horizon-gate.webp',
  },
  {
    index: 9,
    code: 'CH.09',
    id: 'finale',
    title: 'Finale: Gate of Genesis',
    shortTitle: 'Finale',
    location: 'Horizon Sky-Bridge',
    senaPose: 'welcome',
    senaDialogue:
      'The sky-bridge lies open toward dawn. Registration is COMING SOON—step forward when the seal breaks, or replay the journey anytime.',
    sceneImage: '/assets/scenes/horizon-gate.webp',
  },
];
