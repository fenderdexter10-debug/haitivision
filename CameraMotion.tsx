import { demoArt } from '../services/ai'
import { useApp } from '../store'
import { Button, PageHeader } from '../components/ui'
import { MotionPlayer } from '../components/MotionPlayer'
import { MOTIONS } from '../data/options'

const SAMPLE = demoArt('camera-sample', '16:9')

export default function CameraMotion() {
  const { motion, setMotion, go } = useApp()
  const cur = MOTIONS.find((m) => m.id === motion) ?? MOTIONS[0]
  return (
    <div className="space-y-5">
      <PageHeader title="Camera Motion" sub="Tap a movement to preview it, then use it in a video." />
      <MotionPlayer key={cur.id} src={SAMPLE} motion={cur.id} duration={4} loop />
      <div>
        <div className="font-display text-xl font-bold">{cur.label}</div>
        <p className="text-sm text-slate-400">{cur.hint}</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {MOTIONS.map((m) => (
          <button key={m.id} onClick={() => setMotion(m.id)}
            className={`min-h-12 rounded-xl border px-3 text-sm transition active:scale-95 ${
              m.id === cur.id ? 'border-gold bg-gold/10 font-bold text-gold' : 'border-line bg-panel text-slate-300'}`}>{m.label}</button>
        ))}
      </div>
      <Button className="w-full" onClick={() => go('video')}>Use {cur.label} in Video Studio</Button>
    </div>
  )
}
