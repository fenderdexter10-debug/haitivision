import { useState } from 'react'
import { Download, Sparkles, Video } from 'lucide-react'
import { ai } from '../services/ai'
import { useApp } from '../store'
import { Button, Card, Label, PageHeader, Segmented, Skeletons, Upload } from '../components/ui'
import { FORMAT_OPTIONS, IDEAS } from '../data/options'

export default function ImageStudio() {
  const { add, go, settings, setSource } = useApp()
  const [src, setSrc] = useState<string>()
  const [prompt, setPrompt] = useState('')
  const [format, setFormat] = useState(settings.format)
  const [count, setCount] = useState(2)
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<string[]>([])
  const [err, setErr] = useState('')

  const run = async () => {
    if (!prompt.trim()) { setErr('Describe the image you want first.'); return }
    setErr(''); setBusy(true); setRes([])
    try {
      const out = await ai.generateImages({ prompt, format, count, source: src })
      setRes(out)
      out.forEach((thumb) => add({ kind: 'image', title: prompt.slice(0, 40), prompt, format, thumb }))
    } catch { setErr('Generation failed. Check your connection and try again.') }
    finally { setBusy(false) }
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Image Studio" sub="Describe a scene, or start from one of your photos." />
      <Card className="space-y-4">
        <div><Label>Reference image (optional)</Label><Upload value={src} onChange={setSrc} /></div>
        <div>
          <Label>Prompt</Label>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={4} maxLength={500}
            placeholder="A lone drummer on a rooftop in Port-au-Prince at sunset, 35mm film"
            className="w-full resize-none rounded-xl border border-line bg-panel2 p-3 text-base placeholder:text-slate-500" />
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {IDEAS.map((i) => (
              <button key={i} onClick={() => setPrompt(i)}
                className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs text-slate-300">{i}</button>
            ))}
          </div>
        </div>
        <div><Label>Format</Label><Segmented value={format} options={FORMAT_OPTIONS} onChange={setFormat} /></div>
        <div><Label>Number of images</Label>
          <Segmented value={count} options={[{ v: 1, l: '1' }, { v: 2, l: '2' }, { v: 4, l: '4' }]} onChange={setCount} /></div>
        {err && <p role="alert" className="text-sm text-coral">{err}</p>}
        <Button className="w-full" loading={busy} onClick={run}><Sparkles size={18} /> Generate Image</Button>
      </Card>

      <section aria-live="polite">
        <h2 className="mb-3 font-display text-xl font-bold">Results</h2>
        {busy && <Skeletons n={count} ratio={format} />}
        {!busy && res.length === 0 && <p className="text-sm text-slate-500">Your images will appear here.</p>}
        <div className="grid grid-cols-2 gap-3">
          {res.map((t, i) => (
            <div key={i} className="rise overflow-hidden rounded-xl border border-line bg-panel">
              <img src={t} alt={`Result ${i + 1}`} className="w-full" />
              <div className="flex">
                <a href={t} download={`haitivision-${i + 1}.svg`} className="flex flex-1 justify-center p-3 text-slate-300" aria-label="Download"><Download size={18} /></a>
                <button onClick={() => { setSource(t); go('video') }} className="flex flex-1 justify-center p-3 text-gold" aria-label="Animate in Video Studio"><Video size={18} /></button>
              </div>
            </div>
          ))}
        </div>
        {res.length > 0 && <p className="mt-3 text-xs text-slate-500">Saved to My Creations.</p>}
      </section>
    </div>
  )
}
