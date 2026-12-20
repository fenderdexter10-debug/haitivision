import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { MOTIONS } from '../data/options'

/** Lecteur de démonstration : applique un mouvement de caméra à une image.
 *  Quand un vrai moteur vidéo sera branché, ce composant lira simplement un fichier <video>. */
export function MotionPlayer({ src, motion, duration, format = '16:9', loop = false }: {
  src: string; motion: string; duration: number; format?: string; loop?: boolean
}) {
  const m = MOTIONS.find((x) => x.id === motion) ?? MOTIONS[0]
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(true)
  const last = useRef(0)

  useEffect(() => {
    if (!playing) return
    let raf = 0
    last.current = performance.now()
    const tick = (now: number) => {
      const dt = (now - last.current) / 1000
      last.current = now
      setT((p) => {
        const v = p + dt / duration
        if (v < 1) return v
        if (loop) return v - 1
        setPlaying(false)
        return 1
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, duration, loop])

  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
  const [s, x, y, r] = m.from.map((a, i) => a + (m.to[i] - a) * e)
  const toggle = () => { if (t >= 1) setT(0); setPlaying((p) => !p) }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-black">
      <div className="relative mx-auto w-full overflow-hidden"
        style={{ aspectRatio: format.replace(':', ' / '), maxHeight: '68vh' }}>
        <img src={src} alt="Video preview" className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ transform: `translate(${x}%, ${y}%) scale(${s}) rotate(${r}deg)` }} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[6%] bg-black/70" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[6%] bg-black/70" />
      </div>
      <div className="flex items-center gap-3 bg-panel px-3 py-2">
        <button onClick={toggle} aria-label={playing ? 'Pause' : t >= 1 ? 'Replay' : 'Play'}
          className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink">
          {playing ? <Pause size={18} /> : t >= 1 ? <RotateCcw size={18} /> : <Play size={18} />}
        </button>
        <input type="range" min={0} max={1000} value={Math.round(t * 1000)} aria-label="Timeline"
          onChange={(ev) => { setPlaying(false); setT(Number(ev.target.value) / 1000) }}
          className="h-2 flex-1 accent-gold" />
        <span className="w-14 text-right text-xs tabular-nums text-slate-400">
          {(t * duration).toFixed(1)}/{duration}s
        </span>
      </div>
    </div>
  )
}
