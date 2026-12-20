export const FORMAT_OPTIONS = [
  { v: '1:1', l: '1:1' }, { v: '4:5', l: '4:5' }, { v: '9:16', l: '9:16' }, { v: '16:9', l: '16:9' },
]
export const DURATION_OPTIONS = [
  { v: 3, l: '3 s' }, { v: 5, l: '5 s' }, { v: 8, l: '8 s' }, { v: 10, l: '10 s' },
]
export const IDEAS = [
  'Citadelle Laferrière at golden hour, cinematic',
  'Carnival in Jacmel, neon night, 35mm film',
  'Fisherman at dawn on a turquoise bay',
]

// from / to = [scale, x %, y %, rotation °]
export interface Motion { id: string; label: string; hint: string; from: number[]; to: number[] }
export const MOTIONS: Motion[] = [
  { id: 'push', label: 'Push in', hint: 'Slow move toward the subject', from: [1, 0, 0, 0], to: [1.35, 0, 0, 0] },
  { id: 'pull', label: 'Pull out', hint: 'Reveal the wider scene', from: [1.35, 0, 0, 0], to: [1, 0, 0, 0] },
  { id: 'panl', label: 'Pan left', hint: 'Glide sideways to the left', from: [1.25, 6, 0, 0], to: [1.25, -6, 0, 0] },
  { id: 'panr', label: 'Pan right', hint: 'Glide sideways to the right', from: [1.25, -6, 0, 0], to: [1.25, 6, 0, 0] },
  { id: 'tiltup', label: 'Tilt up', hint: 'Rise from ground to sky', from: [1.25, 0, 6, 0], to: [1.25, 0, -6, 0] },
  { id: 'tiltdown', label: 'Tilt down', hint: 'Sink from sky to ground', from: [1.25, 0, -6, 0], to: [1.25, 0, 6, 0] },
  { id: 'orbit', label: 'Orbit', hint: 'Circle around with a slight roll', from: [1.3, -4, 0, -3], to: [1.3, 4, 0, 3] },
  { id: 'crash', label: 'Crash zoom', hint: 'Fast, punchy zoom', from: [1, 0, 0, 0], to: [1.7, 0, 0, 0] },
]
