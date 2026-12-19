export interface CitadelCameraShot {
  chapterId: string;
  shotCode: string;
  shotName: string;
  position: [number, number, number];
  lookAt: [number, number, number];
  roll: number;
  fov: number;
  fogColor: string;
  fogDensity: number;
}

/**
 * Nine distinct cinema camera rigs flying through the 3D Infinite Loom-Citadel.
 * Interpolated continuously with native vertical scroll position (no scroll-hijacking).
 */
export const CITADEL_SHOTS: CitadelCameraShot[] = [
  {
    chapterId: 'prologue',
    shotCode: 'CAM.01 // ABYSS CRANE',
    shotName: 'High Diagonal Plunge Over Infinite Chasm',
    position: [19, 17, 36],
    lookAt: [-2, 3, -8],
    roll: -0.07,
    fov: 52,
    fogColor: '#090d1c',
    fogDensity: 0.013,
  },
  {
    chapterId: 'calling',
    shotCode: 'CAM.02 // CORRIDOR TRACK',
    shotName: 'Lateral Shoji Gallery Dolly Shot',
    position: [-16, 11, 20],
    lookAt: [7, 8, -7],
    roll: 0.04,
    fov: 46,
    fogColor: '#0c1022',
    fogDensity: 0.014,
  },
  {
    chapterId: 'domains',
    shotCode: 'CAM.03 // MONOLITH HERO TILT',
    shotName: 'Low-Angle Sweep Beneath Floating Isles',
    position: [21, -5, 16],
    lookAt: [0, 11, -14],
    roll: -0.05,
    fov: 50,
    fogColor: '#091124',
    fogDensity: 0.013,
  },
  {
    chapterId: 'prizes',
    shotCode: 'CAM.04 // GILDED VAULT RISE',
    shotName: 'Cathedral Pillar Ascent in Amber Bloom',
    position: [0, -11, 12],
    lookAt: [0, 13, -18],
    roll: 0,
    fov: 48,
    fogColor: '#130e1c',
    fogDensity: 0.012,
  },
  {
    chapterId: 'codex',
    shotCode: 'CAM.05 // GRAVITY SHIFT',
    shotName: 'Inverted-Axis Dutch Tilt Through Endless Stairs',
    position: [-23, 5, 3],
    lookAt: [4, -4, -24],
    roll: 0.25,
    fov: 55,
    fogColor: '#090c1b',
    fogDensity: 0.014,
  },
  {
    chapterId: 'countdown',
    shotCode: 'CAM.06 // AXIAL CHRONOMETER',
    shotName: 'Symmetric Framing on Suspended Astrolabe Rings',
    position: [0, 6, 4],
    lookAt: [0, 6, -34],
    roll: 0,
    fov: 43,
    fogColor: '#081020',
    fogDensity: 0.012,
  },
  {
    chapterId: 'alliance',
    shotCode: 'CAM.07 // ATRIUM LANTERN PAN',
    shotName: 'Wide Crane Across Ceremonial Lantern Pillars',
    position: [24, 2, -5],
    lookAt: [-6, 4, -26],
    roll: -0.04,
    fov: 48,
    fogColor: '#120d1d',
    fogDensity: 0.013,
  },
  {
    chapterId: 'archive',
    shotCode: 'CAM.08 // LANTERN DESCENT',
    shotName: 'Vertiginous Bird’s-Eye Drop Into Endless Shaft',
    position: [-9, 28, -11],
    lookAt: [1, -14, -25],
    roll: 0.09,
    fov: 56,
    fogColor: '#080b18',
    fogDensity: 0.013,
  },
  {
    chapterId: 'finale',
    shotCode: 'CAM.09 // HORIZON GATE FLYTHROUGH',
    shotName: 'Sky-Bridge Approach Toward Dawn Portal',
    position: [0, 8, -17],
    lookAt: [0, 10, -64],
    roll: 0,
    fov: 50,
    fogColor: '#11152b',
    fogDensity: 0.01,
  },
];

export function getShotByChapterId(id: string): CitadelCameraShot {
  return CITADEL_SHOTS.find((s) => s.chapterId === id) ?? CITADEL_SHOTS[0];
}
