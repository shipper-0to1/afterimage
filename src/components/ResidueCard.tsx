import { useEffect, useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import type { Residue } from '../lib/types'
import { currentOpacity, HALF_LIFE_LABELS } from '../lib/types'
import { useStore } from '../lib/store'
import { cn } from '../lib/utils'

export function ResidueCard({ residue, faded }: { residue: Residue; faded?: boolean }) {
  const remove = useStore((s) => s.remove)
  const [opacity, setOpacity] = useState(() => currentOpacity(residue))

  useEffect(() => {
    if (faded) return
    const tick = () => setOpacity(currentOpacity(residue))
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [residue, faded])

  const visual = faded ? 0.35 : Math.max(0.12, opacity)

  return (
    <article
      className={cn(
        'relative rounded-2xl border p-5 transition-all duration-700',
        faded
          ? 'bg-sediment/40 border-sediment/60 grayscale'
          : 'bg-paper/[0.04] border-paper/10 hover:border-paper/20'
      )}
      style={{
        opacity: visual,
        boxShadow: faded ? 'none' : `0 0 ${40 * opacity}px ${-8 * opacity}px ${residue.color}33`,
      }}
    >
      <div
        className="absolute top-0 left-4 right-4 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${residue.color}, transparent)`, opacity: visual }}
      />

      <p className="font-serif text-lg leading-relaxed text-paper/95 whitespace-pre-wrap">
        {residue.body}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
        <span
          className="inline-block w-2 h-2 rounded-full"
          style={{ backgroundColor: residue.color }}
        />
        <span>{formatDistanceToNow(new Date(residue.createdAt), { addSuffix: true })}</span>
        <span>·</span>
        <span>intensity {residue.intensity}</span>
        <span>·</span>
        <span>{HALF_LIFE_LABELS[residue.halfLife]}</span>
        {residue.place && (
          <>
            <span>·</span>
            <span>{residue.place}</span>
          </>
        )}
        <button
          onClick={() => remove(residue.id)}
          className="ml-auto opacity-0 group-hover:opacity-100 hover:text-paper transition-opacity"
          title="remove"
        >
          ×
        </button>
      </div>
    </article>
  )
}
