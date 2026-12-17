import { useState } from 'react'
import { useStore } from '../lib/store'
import type { Intensity, HalfLife } from '../lib/types'
import { HALF_LIFE_LABELS, COLORS } from '../lib/types'
import { cn } from '../lib/utils'

export function Composer() {
  const add = useStore((s) => s.add)
  const [body, setBody] = useState('')
  const [intensity, setIntensity] = useState<Intensity>(3)
  const [halfLife, setHalfLife] = useState<HalfLife>(24)
  const [color, setColor] = useState<string>(COLORS[0])
  const [place, setPlace] = useState('')
  const [open, setOpen] = useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!body.trim()) return
    add({ body, intensity, halfLife, color, place: place || undefined })
    setBody('')
    setPlace('')
    setIntensity(3)
    setHalfLife(24)
    setOpen(false)
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 pointer-events-none">
      <div className="max-w-xl mx-auto px-4 pb-6 pointer-events-auto">
        {!open ? (
          <button
            onClick={() => setOpen(true)}
            className="w-full rounded-2xl bg-paper/95 text-ink px-5 py-4 text-left shadow-2xl shadow-black/40 border border-glow/20 hover:bg-white transition-colors font-serif text-lg"
          >
            <span className="text-muted">What remains…</span>
          </button>
        ) : (
          <form
            onSubmit={submit}
            className="rounded-2xl bg-paper text-ink p-5 shadow-2xl shadow-black/50 border border-glow/30 space-y-4"
          >
            <textarea
              autoFocus
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="The feeling that stayed after…"
              rows={3}
              className="w-full resize-none bg-transparent outline-none font-serif text-lg leading-relaxed placeholder:text-muted/60"
            />

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-mono">
              <label className="flex items-center gap-2">
                <span className="text-muted uppercase tracking-wider text-xs">intensity</span>
                <div className="flex gap-1">
                  {([1, 2, 3, 4, 5] as Intensity[]).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setIntensity(n)}
                      className={cn(
                        'w-7 h-7 rounded-full border text-xs transition-all',
                        intensity >= n
                          ? 'bg-ink text-paper border-ink'
                          : 'border-muted/40 text-muted hover:border-ink/40'
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </label>

              <label className="flex items-center gap-2">
                <span className="text-muted uppercase tracking-wider text-xs">half-life</span>
                <select
                  value={halfLife}
                  onChange={(e) => setHalfLife(Number(e.target.value) as HalfLife)}
                  className="bg-transparent border border-muted/30 rounded-lg px-2 py-1 outline-none"
                >
                  {(Object.keys(HALF_LIFE_LABELS) as unknown as HalfLife[]).map((h) => (
                    <option key={h} value={h}>
                      {HALF_LIFE_LABELS[h]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex gap-1.5">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={cn(
                      'w-5 h-5 rounded-full transition-transform',
                      color === c ? 'scale-125 ring-2 ring-offset-1 ring-ink' : 'opacity-70 hover:opacity-100'
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <input
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="place (optional)"
                className="flex-1 min-w-[120px] bg-transparent border-b border-muted/30 outline-none font-mono text-sm py-1 placeholder:text-muted/50"
              />
            </div>

            <div className="flex justify-between items-center pt-1">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-muted font-mono text-sm hover:text-ink"
              >
                cancel
              </button>
              <button
                type="submit"
                disabled={!body.trim()}
                className="rounded-xl bg-ink text-paper px-5 py-2.5 font-mono text-sm disabled:opacity-30 hover:bg-sediment transition-colors"
              >
                leave residue
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
