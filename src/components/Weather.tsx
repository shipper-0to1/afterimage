import { useMemo } from 'react'
import { useStore } from '../lib/store'
import { currentOpacity, isFaded } from '../lib/types'

export function Weather() {
  const residues = useStore((s) => s.residues)

  const climate = useMemo(() => {
    const active = residues.filter((r) => !isFaded(r))
    if (active.length === 0) return null

    const weighted = active.reduce(
      (acc, r) => {
        const o = currentOpacity(r)
        return {
          intensity: acc.intensity + r.intensity * o,
          weight: acc.weight + o,
          colors: [...acc.colors, { c: r.color, w: o }],
        }
      },
      { intensity: 0, weight: 0, colors: [] as { c: string; w: number }[] }
    )

    const avg = weighted.weight > 0 ? weighted.intensity / weighted.weight : 0
    const dominant = weighted.colors.sort((a, b) => b.w - a.w)[0]?.c

    let label = 'still'
    if (avg >= 4) label = 'storm'
    else if (avg >= 3) label = 'heavy'
    else if (avg >= 2) label = 'present'
    else if (avg >= 1) label = 'light'
    else label = 'trace'

    return { label, avg, dominant, count: active.length }
  }, [residues])

  if (!climate) {
    return (
      <div className="font-mono text-xs text-muted tracking-widest uppercase">
        no active residue
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase text-muted">
      <span
        className="w-2.5 h-2.5 rounded-full"
        style={{ backgroundColor: climate.dominant, boxShadow: `0 0 12px ${climate.dominant}` }}
      />
      <span>
        climate · {climate.label}
      </span>
      <span className="text-paper/40">·</span>
      <span>{climate.count} active</span>
    </div>
  )
}
