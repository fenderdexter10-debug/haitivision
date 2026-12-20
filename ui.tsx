import { useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Loader2, Upload as UpIcon, X } from 'lucide-react'

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-line bg-panel p-4 ${className}`}>{children}</div>
)

export function Button({
  variant = 'primary', loading, className = '', children, ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost'; loading?: boolean }) {
  const v = variant === 'primary' ? 'bg-gold font-bold text-ink' : 'border border-line bg-panel2 text-slate-200'
  return (
    <button {...p} disabled={p.disabled || loading}
      className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm transition active:scale-95 disabled:opacity-50 ${v} ${className}`}>
      {loading && <Loader2 className="animate-spin" size={18} />}
      {children}
    </button>
  )
}

export const Label = ({ children }: { children: ReactNode }) => (
  <div className="mb-2 text-sm font-medium text-slate-300">{children}</div>
)

export const PageHeader = ({ title, sub }: { title: string; sub: string }) => (
  <div className="mb-5">
    <h1 className="font-display text-3xl font-extrabold tracking-tight">{title}</h1>
    <p className="mt-1 text-sm text-slate-400">{sub}</p>
  </div>
)

export function Segmented<T extends string | number>({ value, options, onChange }: {
  value: T; options: { v: T; l: string }[]; onChange: (v: T) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={String(o.v)} onClick={() => onChange(o.v)}
          className={`min-h-11 flex-1 rounded-xl border px-3 text-sm transition active:scale-95 ${
            o.v === value ? 'border-gold bg-gold/10 font-bold text-gold' : 'border-line bg-panel2 text-slate-300'}`}>
          {o.l}
        </button>
      ))}
    </div>
  )
}

export const Empty = ({ title, hint, children }: { title: string; hint: string; children?: ReactNode }) => (
  <div className="rounded-2xl border border-dashed border-line px-6 py-10 text-center">
    <div className="font-display text-lg font-bold">{title}</div>
    <p className="mx-auto mt-1 max-w-xs text-sm text-slate-400">{hint}</p>
    {children && <div className="mt-4 flex justify-center">{children}</div>}
  </div>
)

export const Skeletons = ({ n, ratio }: { n: number; ratio: string }) => (
  <div className="grid grid-cols-2 gap-3">
    {Array.from({ length: n }, (_, i) => (
      <div key={i} className="shimmer rounded-xl" style={{ aspectRatio: ratio.replace(':', ' / ') }} />
    ))}
  </div>
)

/** Réduit la photo (1024 px max) pour garder l'app rapide et le stockage léger. */
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  const img = new Image()
  img.src = url
  await img.decode()
  const k = Math.min(1, 1024 / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k)
  c.height = Math.round(img.height * k)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  URL.revokeObjectURL(url)
  return c.toDataURL('image/jpeg', 0.85)
}

export function Upload({ value, onChange }: { value?: string; onChange: (v?: string) => void }) {
  const ref = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const pick = async (f?: File) => {
    if (!f) return
    setBusy(true); setErr('')
    try { onChange(await shrink(f)) } catch { setErr('This file could not be read. Choose a JPG or PNG image.') }
    setBusy(false)
  }
  return (
    <div>
      <input ref={ref} type="file" accept="image/*" hidden
        onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = '' }} />
      {value ? (
        <div className="relative overflow-hidden rounded-xl border border-line">
          <img src={value} alt="Imported" className="max-h-64 w-full object-cover" />
          <button onClick={() => onChange(undefined)} aria-label="Remove image"
            className="absolute right-2 top-2 rounded-full bg-black/70 p-2"><X size={16} /></button>
        </div>
      ) : (
        <button onClick={() => ref.current?.click()}
          className="flex w-full flex-col items-center gap-1 rounded-xl border-2 border-dashed border-line bg-panel2/50 py-8 text-slate-300 active:scale-[.98]">
          {busy ? <Loader2 className="animate-spin" /> : <UpIcon />}
          <span className="text-sm font-medium">Import an image</span>
          <span className="text-xs text-slate-500">Tap to choose a photo from your phone</span>
        </button>
      )}
      {err && <p className="mt-2 text-sm text-coral">{err}</p>}
    </div>
  )
}
