import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Residue, Intensity, HalfLife } from './types'
import { computeFadesAt, COLORS } from './types'

interface State {
  residues: Residue[]
  add: (input: {
    body: string
    intensity: Intensity
    halfLife: HalfLife
    color?: string
    place?: string
    tags?: string[]
  }) => void
  remove: (id: string) => void
  clearSediment: () => void
}

function uid() {
  return crypto.randomUUID()
}

export const useStore = create<State>()(
  persist(
    (set) => ({
      residues: [],
      add: ({ body, intensity, halfLife, color, place, tags }) => {
        const createdAt = new Date().toISOString()
        const residue: Residue = {
          id: uid(),
          body: body.trim(),
          intensity,
          halfLife,
          color: color ?? COLORS[Math.floor(Math.random() * COLORS.length)],
          place: place?.trim() || undefined,
          tags: tags?.filter(Boolean) ?? [],
          createdAt,
          fadesAt: computeFadesAt(createdAt, intensity, halfLife),
        }
        set((s) => ({ residues: [residue, ...s.residues] }))
      },
      remove: (id) => set((s) => ({ residues: s.residues.filter((r) => r.id !== id) })),
      clearSediment: () =>
        set((s) => ({
          residues: s.residues.filter((r) => new Date(r.fadesAt).getTime() > Date.now()),
        })),
    }),
    { name: 'afterimage-v1' }
  )
)
