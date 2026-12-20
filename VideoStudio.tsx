import { useState } from 'react'
import { Video } from 'lucide-react'
import { ai } from '../services/ai'
import { useApp } from '../store'
import { Button, Card, Label, PageHeader, Segmented, Upload } from '../components/ui'
import { MotionPlayer } from '../components/MotionPlayer'
import { DURATION_OPTIONS, FORMAT_OPTIONS, MOTIONS } from '../data/options'

interface Result { poster: string; motion: string; duration: number; format: string }

export default function VideoStudio() {
  const { add, settings, source, setSource, motion, setMotion } = useApp()
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState(5)
  const [format, setFormat] = useState(settings.format)
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<Result>()
  const [err, setErr] = useState('')

  const run = async () => {
    if (!source && !prompt.trim()) { setErr('Import an image or describe the movement first.'); return }
    setErr(''); setBusy(true); setRes(undefined)
    try {
      const { poster } = await ai.generateVideo({ prompt: prompt || 'camera move', format, motion, duration, source })
      setRes({ poster, motion, duration, format })
      add({ kind: 'video', title: prompt.slice(0, 40) || MOTIONS.find((m) => m.id === motion)!.label, prompt, format, thumb: poster, motion, duration })
    } catch { setErr('Generation failed. Check your connection and try again.') }
    finally { setBusy(false) }
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Video Studio" sub="Bring a still image to life with a camera move." />
      <Card className="space-y-4">
        <div><Label>Source image</Label><Upload value={source} onChange={setSource} /></div>
        <div>
          <Label>Describe the movement</Label>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} maxLength={300}
            placeholder="The camera slowly drifts toward the dancers as the lights flicker"
            className="w-full resize-none rounded-xl border border-line bg-panel2 p-3 text-base placeholder:text-slate-500" />
        </div>
        <div>
          <Label>Camera motion</Label>
          <div className="grid grid-cols-2 gap-2">
            {MOTIONS.map((m) => (
              <button key={m.id} onClick={() => setMotion(m.id)}
                className={`min-h-11 rounded-xl border px-3 text-sm transition active:scale-95 ${
                  m.id === motion ? 'border-gold bg-gold/10 font-bold text-gold' : 'border-line bg-panel2 text-slate-300'}`}>{m.label}</button>
            ))}
          </div>
        </div>
        <div><Label>Duration</Label><Segmented value={duration} options={DURATION_OPTIONS} onChange={setDuration} /></div>
        <div><Label>Format</Label><Segmented value={format} options={FORMAT_OPTIONS} onChange={setFormat} /></div>
        {err && <p role="alert" className="text-sm text-coral">{err}</p>}
        <Button className="w-full" loading={busy} onClick={run}><Video size={18} /> Generate Video</Button>
      </Card>

      <section aria-live="polite">
        <h2 className="mb-3 font-display text-xl font-bold">Player</h2>
        {busy && <div className="shimmer aspect-video rounded-2xl" />}
        {res && <div className="rise"><MotionPlayer key={res.poster + res.motion} src={res.poster} motion={res.motion} duration={res.duration} format={res.format} /><p className="mt-3 text-xs text-slate-500">Saved to My Creations. Demo preview: a camera move applied to your image.</p></div>}
        {!busy && !res && <p className="text-sm text-slate-500">Your video will appear here.</p>}
      </section>
    </div>
  )
}
