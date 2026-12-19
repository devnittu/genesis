export interface CitadelCameraShot {
  chapterId: string;
  shotName: string;
  position: [number, number, number];
  lookAt: [number, number, number];
  roll: number;
  fov: number;
  fogColor: string;
  fogDensity: number;
}

/**
 * Nine continuous movie camera shots moving *physically inside* the Japanese Castle:
 * From standing outside the closed Shoji Entrance Gate (Prologue) -> parting the doors ->
 * gliding down warm tatami corridors, past shrines, treasury altars, inverted rafters,
 * silent temple bell, vermilion council room, lantern shaft, and out onto the Dawn Keep.
 */
export const CITADEL_SHOTS: CitadelCameraShot[] = [
  {
    chapterId: 'prologue',
    shotName: 'Threshold Shoji Gate',
    position: [0, 3.2, 30],
    lookAt: [0, 3.6, 8],
    roll: 0,
    fov: 50,
    fogColor: '#0c0a0f',
    fogDensity: 0.014,
  },
  {
    chapterId: 'calling',
    shotName: 'Inner Lantern Corridor',
    position: [-2.8, 3.4, 14],
    lookAt: [2.2, 4.0, -6],
    roll: 0.02,
    fov: 48,
    fogColor: '#120d11',
    fogDensity: 0.013,
  },
  {
    chapterId: 'domains',
    shotName: 'Shrine Atrium Low Tilt',
    position: [7.5, 2.5, 3],
    lookAt: [-1, 7.2, -13],
    roll: -0.04,
    fov: 52,
    fogColor: '#110d14',
    fogDensity: 0.012,
  },
  {
    chapterId: 'prizes',
    shotName: 'Gilded Treasury Sanctum',
    position: [-1.5, 4.8, -6],
    lookAt: [2.5, 6.2, -23],
    roll: 0,
    fov: 46,
    fogColor: '#160f11',
    fogDensity: 0.011,
  },
  {
    chapterId: 'codex',
    shotName: 'Inverted Rafter Gravity Shift',
    position: [-12, 9.5, -14],
    lookAt: [4, 2.5, -31],
    roll: 0.2,
    fov: 56,
    fogColor: '#0f0c14',
    fogDensity: 0.012,
  },
  {
    chapterId: 'countdown',
    shotName: 'Silent Bell Axial Frame',
    position: [0, 5.2, -24],
    lookAt: [0, 7.4, -42],
    roll: 0,
    fov: 44,
    fogColor: '#0d0c13',
    fogDensity: 0.012,
  },
  {
    chapterId: 'alliance',
    shotName: 'Vermilion Council Pan',
    position: [11, 4.2, -32],
    lookAt: [-3, 4.8, -48],
    roll: -0.03,
    fov: 48,
    fogColor: '#150c10',
    fogDensity: 0.012,
  },
  {
    chapterId: 'archive',
    shotName: 'Lantern Well Descent',
    position: [-6.5, 19.5, -42],
    lookAt: [1.5, -6, -54],
    roll: 0.06,
    fov: 55,
    fogColor: '#0c0a10',
    fogDensity: 0.012,
  },
  {
    chapterId: 'finale',
    shotName: 'Dawn Keep Sky-Bridge',
    position: [0, 6.4, -50],
    lookAt: [0, 8.2, -84],
    roll: 0,
    fov: 50,
    fogColor: '#16111a',
    fogDensity: 0.009,
  },
];

export function getShotByChapterId(id: string): CitadelCameraShot {
  return CITADEL_SHOTS.find((s) => s.chapterId === id) ?? CITADEL_SHOTS[0];
}
