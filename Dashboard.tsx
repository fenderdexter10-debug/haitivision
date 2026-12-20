import { Aperture, Clapperboard, Image as ImageIcon, Video, type LucideIcon } from 'lucide-react'
import { useApp } from '../store'
import { demoArt } from '../services/ai'
import { Button, Card, Empty } from '../components/ui'
import type { Page } from '../types'

const TOOLS: { p: Page; t: string; d: string; i: LucideIcon }[] = [
  { p: 'image', t: 'Image Studio', d: 'Turn a prompt or a photo into a still', i: ImageIcon },
  { p: 'video', t: 'Video Studio', d: 'Animate an image with a camera move', i: Video },
  { p: 'storyboard', t: 'Storyboard', d: 'Plan a scene-by-scene sequence', i: Clapperboard },
  { p: 'camera', t: 'Camera Motion', d: 'Preview every camera movement', i: Aperture },
]

export default function Dashboard() {
  const { items, go } = useApp()
  const n = (k: string) => items.filter((i) => i.kind === k).length
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-line p-6 pt-24"
        style={{ background: `linear-gradient(0deg,#080a12 12%,#080a1255 100%),url("${demoArt('haiti-hero', '16:9')}") center/cover` }}>
        <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight">Shoot your story before you film it.</h1>
        <p className="mt-2 max-w-sm text-sm text-slate-300">Images, camera moves and storyboards, built from your phone.</p>
        <div className="mt-5 flex gap-3">
          <Button onClick={() => go('image')}>Create an image</Button>
          <Button variant="ghost" onClick={() => go('video')}>Create a video</Button>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3 text-center">
        {[['Images', n('image')], ['Videos', n('video')], ['Storyboards', n('storyboard')]].map(([l, v]) => (
          <Card key={l as string} className="py-3"><div className="font-display text-2xl font-bold">{v}</div><div className="text-xs text-slate-400">{l}</div></Card>
        ))}
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Tools</h2>
        <div className="grid grid-cols-2 gap-3">
          {TOOLS.map((t) => (
            <button key={t.p} onClick={() => go(t.p)}
              className="rounded-2xl border border-line bg-panel p-4 text-left transition active:scale-95">
              <t.i className="mb-3 text-gold" />
              <div className="font-bold">{t.t}</div>
              <div className="mt-1 text-xs text-slate-400">{t.d}</div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Recent creations</h2>
        {items.length === 0 ? (
          <Empty title="Nothing here yet" hint="Generate your first image and it will appear here.">
            <Button onClick={() => go('image')}>Open Image Studio</Button>
          </Empty>
        ) : (
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
            {items.slice(0, 8).map((i) => (
              <button key={i.id} onClick={() => go('creations')} className="w-36 shrink-0 text-left">
                <img src={i.thumb} alt={i.title} className="aspect-square w-full rounded-xl border border-line object-cover" />
                <div className="mt-1 truncate text-xs text-slate-400">{i.title}</div>
              </button>
            ))}
          </div>
        )}
      </section>
      <p className="text-xs text-slate-500">Demo mode: results are sample artwork generated on your device. No paid service is connected.</p>
    </div>
  )
}
