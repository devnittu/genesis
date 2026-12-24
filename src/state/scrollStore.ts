export interface ScrollWorldState {
  progress: number;
  smoothProgress: number;
  velocity: number;
  pointerX: number;
  pointerY: number;
  clickPulse: number;
  theme: 'dark' | 'light';
}

export const scrollWorldState: ScrollWorldState = {
  progress: 0,
  smoothProgress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  clickPulse: 0,
  theme: 'dark',
};

let progressBarEl: HTMLDivElement | null = null;

export function registerProgressBar(el: HTMLDivElement | null) {
  progressBarEl = el;
}

export function updateProgressBar(progress: number) {
  if (!progressBarEl) return;
  const clamped = Math.min(Math.max(progress, 0), 1);
  progressBarEl.style.transform = `scaleX(${clamped})`;
}
