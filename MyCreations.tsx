import { useState } from 'react'
import { Heart, Trash2, X } from 'lucide-react'
import { useApp } from '../store'
import type { Creation } from '../types'
import { Button, Empty, PageHeader, Segmented } from '../components/ui'
import { MotionPlayer } from '../components/MotionPlayer'

const FILTERS = [
  { v: 'all', l: 'All' }, { v: 'image', l: 'Images' }, { v: 'video', l: 'Videos' },
  { v: 'storyboard', l: 'Boards' }, { v: 'fav', l: 'Favorites' },
]

export default function MyCreations() {
  const { items, remove, toggleFav, go } = useApp()
  const [f, setF] = useState('all')
  const [open, setOpen] = useState<string>()
  const list = items.filter((i) => (f === 'all' ? true : f === 'fav' ? i.favorite : i.kind === f))
  const cur: Creation | undefined = items.find((i) => i.id === open)

  return (
    <div className="space-y-5">
      <PageHeader title="My Creations" sub="Everything you generate is saved on this device." />
      <Segmented value={f} options={FILTERS} onChange={setF} />
      {list.length === 0 ? (
        <Empty title={items.length ? 'No match' : 'No creations yet'}
          hint={items.length ? 'Try another filter.' : 'Generate an image, a video or a storyboard to fill this space.'}>
          {!items.length && <Button onClick={() => go('image')}>Open Image Studio</Button>}
        </Empty>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {list.map((i) => (
            <div key={i.id} className="relative">
              <button onClick={() => setOpen(i.id)} className="block w-full text-left">
                <img src={i.thumb} alt={i.title} className="aspect-square w-full rounded-xl border border-line object-cover" />
                <div className="mt-1 truncate text-sm">{i.title}</div>
                <div className="text-xs text-slate-500">{i.kind} · {i.format}</div>
              </button>
              <button onClick={() => toggleFav(i.id)} aria-label="Favorite"
                className="absolute right-2 top-2 rounded-full bg-black/60 p-2">
                <Heart size={16} className={i.favorite ? 'fill-coral text-coral' : 'text-white'} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cur && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 p-4" role="dialog" aria-label={cur.title}>
          <div className="mx-auto max-w-2xl space-y-4 pb-10">
            <div className="flex items-center justify-between">
              <h2 className="truncate font-display text-xl font-bold">{cur.title}</h2>
              <button onClick={() => setOpen(undefined)} aria-label="Close" className="p-2"><X /></button>
            </div>
            {cur.kind === 'image' && <img src={cur.thumb} alt={cur.title} className="w-full rounded-2xl" />}
            {cur.kind === 'video' && <MotionPlayer src={cur.thumb} motion={cur.motion ?? 'push'} duration={cur.duration ?? 5} format={cur.format} />}
            {cur.kind === 'storyboard' && cur.scenes?.map((s) => (
              <div key={s.id} className="space-y-1">
                <img src={s.thumb} alt={s.title} className="w-full rounded-xl" />
                <div className="font-bold">{s.title} <span className="text-xs font-normal text-azure">{s.shot}</span></div>
                <p className="text-sm text-slate-400">{s.description}</p>
              </div>
            ))}
            {cur.prompt && <p className="text-sm text-slate-400">Prompt: {cur.prompt}</p>}
            <Button variant="ghost" className="w-full text-coral" onClick={() => { remove(cur.id); setOpen(undefined) }}>
              <Trash2 size={18} /> Delete this creation
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
