import { useState } from 'react'
import { Check, Clapperboard } from 'lucide-react'
import { ai } from '../services/ai'
import { useApp } from '../store'
import type { Scene } from '../types'
import { Button, Card, Label, PageHeader, Segmented, Skeletons } from '../components/ui'

export default function Storyboard() {
  const { add, go } = useApp()
  const [idea, setIdea] = useState('')
  const [n, setN] = useState(4)
  const [format, setFormat] = useState('16:9')
  const [busy, setBusy] = useState(false)
  const [scenes, setScenes] = useState<Scene[]>([])
  const [saved, setSaved] = useState(false)
  const [err, setErr] = useState('')

  const run = async () => {
    if (!idea.trim()) { setErr('Write the idea of your story first.'); return }
    setErr(''); setBusy(true); setScenes([]); setSaved(false)
    try { setScenes(await ai.generateStoryboard({ idea, scenes: n, format })) }
    catch { setErr('Generation failed. Check your connection and try again.') }
    finally { setBusy(false) }
  }
  const edit = (id: string, patch: Partial<Scene>) => setScenes((s) => s.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const save = () => {
    add({ kind: 'storyboard', title: idea.slice(0, 40), prompt: idea, format, thumb: scenes[0].thumb, scenes })
    setSaved(true)
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Storyboard" sub="Turn one idea into a sequence of shots." />
      <Card className="space-y-4">
        <div>
          <Label>Story idea</Label>
          <textarea value={idea} onChange={(e) => setIdea(e.target.value)} rows={3} maxLength={400}
            placeholder="A young football player leaves Cap-Haïtien for his first big match"
            className="w-full resize-none rounded-xl border border-line bg-panel2 p-3 text-base placeholder:text-slate-500" />
        </div>
        <div><Label>Number of scenes</Label>
          <Segmented value={n} options={[{ v: 4, l: '4' }, { v: 6, l: '6' }, { v: 8, l: '8' }]} onChange={setN} /></div>
        <div><Label>Format</Label>
          <Segmented value={format} options={[{ v: '16:9', l: '16:9 Landscape' }, { v: '9:16', l: '9:16 Vertical' }]} onChange={setFormat} /></div>
        {err && <p role="alert" className="text-sm text-coral">{err}</p>}
        <Button className="w-full" loading={busy} onClick={run}><Clapperboard size={18} /> Generate Storyboard</Button>
      </Card>

      {busy && <Skeletons n={n} ratio={format} />}
      <div className="space-y-3" aria-live="polite">
        {scenes.map((s) => (
          <Card key={s.id} className="rise space-y-3 p-3">
            <img src={s.thumb} alt={s.title} className="mx-auto w-full rounded-xl" style={{ maxHeight: '50vh', objectFit: 'cover' }} />
            <div className="flex items-center gap-2">
              <input value={s.title} onChange={(e) => edit(s.id, { title: e.target.value })} aria-label="Scene title"
                className="min-w-0 flex-1 rounded-lg border border-line bg-panel2 px-3 py-2 font-bold" />
              <span className="shrink-0 rounded-full border border-azure/50 px-2.5 py-1 text-xs text-azure">{s.shot}</span>
            </div>
            <textarea value={s.description} onChange={(e) => edit(s.id, { description: e.target.value })} rows={2} aria-label="Scene description"
              className="w-full resize-none rounded-lg border border-line bg-panel2 p-3 text-sm" />
          </Card>
        ))}
      </div>
      {scenes.length > 0 && (
        saved ? <Button variant="ghost" className="w-full" onClick={() => go('creations')}><Check size={18} /> Saved. Open My Creations</Button>
              : <Button className="w-full" onClick={save}>Save storyboard</Button>
      )}
    </div>
  )
}
