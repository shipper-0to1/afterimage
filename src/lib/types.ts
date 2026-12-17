export type Intensity = 1 | 2 | 3 | 4 | 5

/** Half-life in hours: how long until intensity halves */
export type HalfLife = 6 | 24 | 72 | 168 | 720

export interface Residue {
  id: string
  body: string
  intensity: Intensity
  halfLife: HalfLife
  color: string
  place?: string
  tags: string[]
  createdAt: string // ISO
  /** When intensity effectively reaches ~0 (computed) */
  fadesAt: string
}

export const HALF_LIFE_LABELS: Record<HalfLife, string> = {
  6: 'fleeting',
  24: 'a day',
  72: 'a few days',
  168: 'a week',
  720: 'a month',
}

export const COLORS = [
  '#c45c26', // ember
  '#d4a017', // amber
  '#6b8f71', // moss
  '#5b7c99', // slate blue
  '#9b6b9e', // dusk
  '#b85c5c', // rose
  '#7a9e9f', // sea glass
  '#c9a66b', // sand
] as const

export function computeFadesAt(createdAt: string, intensity: Intensity, halfLife: HalfLife): string {
  // intensity reaches ~0.05 after ~4.3 half-lives (2^-4.3 ≈ 0.05)
  const hours = halfLife * 4.3 * (intensity / 3)
  const d = new Date(createdAt)
  d.setTime(d.getTime() + hours * 60 * 60 * 1000)
  return d.toISOString()
}

/** Current visual opacity 0–1 based on elapsed half-lives */
export function currentOpacity(r: Residue, now = Date.now()): number {
  const created = new Date(r.createdAt).getTime()
  const elapsedHours = (now - created) / (1000 * 60 * 60)
  const remaining = r.intensity * Math.pow(0.5, elapsedHours / r.halfLife)
  return Math.max(0, Math.min(1, remaining / 5))
}

export function isFaded(r: Residue, now = Date.now()): boolean {
  return currentOpacity(r, now) < 0.06
}
