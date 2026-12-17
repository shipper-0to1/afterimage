import { useMemo, useState } from 'react'
import { useStore } from './lib/store'
import { isFaded } from './lib/types'
import { Composer } from './components/Composer'
import { ResidueCard } from './components/ResidueCard'
import { Weather } from './components/Weather'
import { cn } from './lib/utils'

type Tab = 'living' | 'sediment'

export default function App() {
  const residues = useStore((s) => s.residues)
  const clearSediment = useStore((s) => s.clearSediment)
  const [tab, setTab] = useState<Tab>('living')

  const { living, sediment } = useMemo(() => {
    const living: typeof residues = []
    const sediment: typeof residues = []
    for (const r of residues) {
      if (isFaded(r)) sediment.push(r)
      else living.push(r)
    }
    return { living, sediment }
  }, [residues])

  const list = tab === 'living' ? living : sediment

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-ink/80 border-b border-paper/5">
        <div className="max-w-xl mx-auto px-4 py-5 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl tracking-tight text-paper">
              Afterimage
            </h1>
            <p className="font-mono text-[11px] text-muted mt-1 tracking-wide">
              what remains after the moment ends
            </p>
          </div>
          <Weather />
        </div>

        <div className="max-w-xl mx-auto px-4 flex gap-6 pb-3 font-mono text-sm">
          <button
            onClick={() => setTab('living')}
            className={cn(
              'pb-1 border-b-2 transition-colors',
              tab === 'living'
                ? 'border-accent text-paper'
                : 'border-transparent text-muted hover:text-paper/70'
            )}
          >
            living ({living.length})
          </button>
          <button
            onClick={() => setTab('sediment')}
            className={cn(
              'pb-1 border-b-2 transition-colors',
              tab === 'sediment'
                ? 'border-accent text-paper'
                : 'border-transparent text-muted hover:text-paper/70'
            )}
          >
            sediment ({sediment.length})
          </button>
          {tab === 'sediment' && sediment.length > 0 && (
            <button
              onClick={clearSediment}
              className="ml-auto text-muted hover:text-paper/70 text-xs"
            >
              clear sediment
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full px-4 pt-6 pb-36">
        {list.length === 0 ? (
          <EmptyState tab={tab} />
        ) : (
          <ul className="space-y-4">
            {list.map((r) => (
              <li key={r.id} className="group">
                <ResidueCard residue={r} faded={tab === 'sediment'} />
              </li>
            ))}
          </ul>
        )}
      </main>

      <Composer />
    </div>
  )
}

function EmptyState({ tab }: { tab: Tab }) {
  if (tab === 'living') {
    return (
      <div className="text-center pt-20 px-6">
        <div className="text-4xl mb-4 opacity-40">◎</div>
        <p className="font-serif text-xl text-paper/70 leading-relaxed">
          Nothing is lingering yet.
        </p>
        <p className="font-mono text-sm text-muted mt-3 max-w-xs mx-auto leading-relaxed">
          Capture the residue of a moment — the feeling that stayed after it ended. It will fade on its own.
        </p>
      </div>
    )
  }
  return (
    <div className="text-center pt-20 px-6">
      <p className="font-serif text-xl text-paper/50">Sediment is empty.</p>
      <p className="font-mono text-sm text-muted mt-2">
        Fully faded residues settle here.
      </p>
    </div>
  )
}
