export type SenaPose = 'idle' | 'draw' | 'slash' | 'speak' | 'welcome';

export interface ChapterMeta {
  index: number;
  kanjiSeal: string;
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
    kanjiSeal: '第一幕 · 門',
    code: 'Act I',
    id: 'prologue',
    title: 'The Castle Gate',
    shortTitle: 'Gate',
    location: 'Outer Shoji Threshold',
    senaPose: 'draw',
    senaDialogue:
      'Beyond these cedar doors lies an endless castle built from unfinished sparks. Step inside—and let Genesis begin.',
    sceneImage: '/assets/scenes/observatory-rim.webp',
  },
  {
    index: 2,
    kanjiSeal: '第二幕 · 廊',
    code: 'Act II',
    id: 'calling',
    title: 'The Lantern Corridor',
    shortTitle: 'Calling',
    location: 'Inner Cedar Veranda',
    senaPose: 'speak',
    senaDialogue:
      'Builders arrive here with raw prototypes and quiet conviction. Walk the veranda to see how the sanctuary unfolds.',
    sceneImage: '/assets/scenes/observatory-rim.webp',
  },
  {
    index: 3,
    kanjiSeal: '第三幕 · 域',
    code: 'Act III',
    id: 'domains',
    title: 'Hall of Domains',
    shortTitle: 'Domains',
    location: 'Four Shrine Alcoves',
    senaPose: 'speak',
    senaDialogue:
      'Four carved alcoves anchor the castle wing. Their official hackathon themes remain sealed until the council speaks.',
    sceneImage: '/assets/scenes/observatory-rim.webp',
  },
  {
    index: 4,
    kanjiSeal: '第四幕 · 宝',
    code: 'Act IV',
    id: 'prizes',
    title: 'The Treasury Altar',
    shortTitle: 'Prizes',
    location: 'Gilded Cedar Sanctum',
    senaPose: 'welcome',
    senaDialogue:
      'Sixty thousand rupees stands dedicated across five honors—three summit placements and two distinctions of rare craft.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 5,
    kanjiSeal: '第五幕 · 律',
    code: 'Act V',
    id: 'codex',
    title: 'Chamber of Scrolls',
    shortTitle: 'Codex',
    location: 'Inverted Rafter Hall',
    senaPose: 'idle',
    senaDialogue:
      'Where stairways rise sideways and rafters cross above, clarity stays grounded. Every rule waiting on confirmation is marked openly.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 6,
    kanjiSeal: '第六幕 · 時',
    code: 'Act VI',
    id: 'countdown',
    title: 'The Silent Bell Tower',
    shortTitle: 'Timeline',
    location: 'Bronze Chronometer Loft',
    senaPose: 'idle',
    senaDialogue:
      'The great bronze bell hangs motionless in the rafters. Rather than fabricating hours, the schedule awaits official proclamation.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 7,
    kanjiSeal: '第七幕 · 盟',
    code: 'Act VII',
    id: 'alliance',
    title: 'The Council Room',
    shortTitle: 'Alliance',
    location: 'Vermilion Tatami Dais',
    senaPose: 'speak',
    senaDialogue:
      'No great fortress stands alone. Organisations hoping to patronise Genesis builders may leave word at the council desk.',
    sceneImage: '/assets/scenes/gilded-chamber.webp',
  },
  {
    index: 8,
    kanjiSeal: '第八幕 · 蔵',
    code: 'Act VIII',
    id: 'archive',
    title: 'The Lantern Archive',
    shortTitle: 'Archive',
    location: 'Abyssal Lantern Well',
    senaPose: 'speak',
    senaDialogue:
      'Every common question hangs clearly along the lantern shaft—separating confirmed truth from upcoming announcements.',
    sceneImage: '/assets/scenes/horizon-gate.webp',
  },
  {
    index: 9,
    kanjiSeal: '第九幕 · 暁',
    code: 'Act IX',
    id: 'finale',
    title: 'The Dawn Keep',
    shortTitle: 'Finale',
    location: 'Sky-Bridge Battlement',
    senaPose: 'welcome',
    senaDialogue:
      'Beyond the final bridge lies first light. Registration opens soon—return when the bell strikes, or wander the halls freely.',
    sceneImage: '/assets/scenes/horizon-gate.webp',
  },
];
