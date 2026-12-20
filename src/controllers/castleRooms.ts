export type CastleRoomId =
  | 'prologue'
  | 'calling'
  | 'domains'
  | 'prizes'
  | 'codex'
  | 'countdown'
  | 'alliance'
  | 'archive'
  | 'finale';

export interface CastleWaypoint {
  roomId: CastleRoomId;
  shortLabel: string;
  kanji: string;
  title: string;
  /** Walkable eye-level camera position [x, y, z] inside the 3D castle */
  position: [number, number, number];
  /** Initial look target [x, y, z] when arriving at this room */
  lookAt: [number, number, number];
  interactiveHint: string;
}

/**
 * Spatial coordinates inside the 2-floor Walkable Japanese Castle:
 * - Ground Floor (y = 0, eye y = 2.2): Courtyard Gate (z=36) -> Grand Hall (z=6)
 *   -> Left Wing Domains (x=-23) / Right Wing Treasury (x=+23)
 * - Grand Staircase (z = -16..-29): climbs smoothly from y=0 to y=7.5
 * - Upper Floor & Balcony (y = 7.5, eye y = 9.7): Codex Scrolls (x=-10, z=-38),
 *   Bronze Temple Bell (x=0, z=-42), Vermilion Council (x=+10, z=-46),
 *   Lantern Archive (x=-8, z=-56), Dawn Sky-Bridge & Gate (z=-76..-98)
 */
export const CASTLE_WAYPOINTS: CastleWaypoint[] = [
  {
    roomId: 'prologue',
    shortLabel: 'Gate',
    kanji: '門',
    title: 'Otemon Entrance Gate',
    position: [-3.4, 2.3, 33.5],
    lookAt: [0.2, 4.4, 18],
    interactiveHint: 'Click the Shoji Gate Doors or press Enter the Castle',
  },
  {
    roomId: 'calling',
    shortLabel: 'Grand Hall',
    kanji: '広間',
    title: 'Grand Tatami Hall',
    position: [0, 2.3, 12],
    lookAt: [0, 3.2, -4],
    interactiveHint: 'Click the Spirit Lantern Pedestal or explore Left & Right Wings',
  },
  {
    roomId: 'domains',
    shortLabel: 'Domains',
    kanji: '域',
    title: 'West Wing — Shrine of Domains',
    position: [-15.5, 2.3, 2],
    lookAt: [-25, 3.0, 2],
    interactiveHint: 'Click any of the 4 Obsidian Shrine Pillars to inspect tracks',
  },
  {
    roomId: 'prizes',
    shortLabel: 'Treasury',
    kanji: '宝',
    title: 'East Wing — ₹60,000 Treasury',
    position: [15.5, 2.3, 2],
    lookAt: [25, 3.0, 2],
    interactiveHint: 'Click the Gilded Treasury Altar to inspect ₹60,000 prizes',
  },
  {
    roomId: 'codex',
    shortLabel: 'Codex',
    kanji: '律',
    title: 'Upper Loft — Chamber of Scrolls',
    position: [-4, 9.7, -33],
    lookAt: [-11.5, 10.6, -40],
    interactiveHint: 'Climb the stairs & click the Hanging Calligraphy Scrolls',
  },
  {
    roomId: 'countdown',
    shortLabel: 'Bell Loft',
    kanji: '鐘',
    title: 'Upper Loft — Silent Temple Bell',
    position: [0, 9.7, -34],
    lookAt: [0, 11.4, -44],
    interactiveHint: 'Click the Great Bronze Temple Bell to ring it & check Timeline',
  },
  {
    roomId: 'alliance',
    shortLabel: 'Council',
    kanji: '盟',
    title: 'Upper Loft — Vermilion Council',
    position: [4.5, 9.7, -40],
    lookAt: [11.5, 10.0, -47],
    interactiveHint: 'Click the Vermilion Council Desk to send a Sponsor Enquiry',
  },
  {
    roomId: 'archive',
    shortLabel: 'Archive',
    kanji: '蔵',
    title: 'Balcony — Lantern Archive',
    position: [-3, 9.7, -51],
    lookAt: [-9.5, 9.8, -58],
    interactiveHint: 'Click the Lantern Archive Shrine to read Genesis FAQs',
  },
  {
    roomId: 'finale',
    shortLabel: 'Dawn Keep',
    kanji: '暁',
    title: 'Sky-Bridge — The Dawn Keep',
    position: [0, 9.7, -68],
    lookAt: [0, 11.2, -98],
    interactiveHint: 'Walk the Sky-Bridge and click the Dawn Portal Gate',
  },
];

export function getWaypoint(roomId: CastleRoomId): CastleWaypoint {
  return CASTLE_WAYPOINTS.find((w) => w.roomId === roomId) ?? CASTLE_WAYPOINTS[0];
}
