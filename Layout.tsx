import { useState, type ReactNode } from 'react'
import {
  Aperture, Clapperboard, Folder, Image as ImageIcon, LayoutDashboard, Menu,
  Settings, Video, X, Aperture as Logo, type LucideIcon,
} from 'lucide-react'
import { useApp } from '../store'
import type { Page } from '../types'

export const NAV: { id: Page; label: string; icon: LucideIcon }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'image', label: 'Image Studio', icon: ImageIcon },
  { id: 'video', label: 'Video Studio', icon: Video },
  { id: 'storyboard', label: 'Storyboard', icon: Clapperboard },
  { id: 'camera', label: 'Camera Motion', icon: Aperture },
  { id: 'creations', label: 'My Creations', icon: Folder },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const Brand = () => (
  <div className="flex items-center gap-2">
    <div className="grid h-9 w-9 place-items-center rounded-xl bg-gold text-ink"><Logo size={20} strokeWidth={2.5} /></div>
    <div className="font-display text-lg font-extrabold leading-none">HaitiVision <span className="text-gold">AI</span></div>
  </div>
)

export function Layout({ children }: { children: ReactNode }) {
  const { page, go } = useApp()
  const [more, setMore] = useState(false)
  const main = NAV.slice(0, 4)
  const extra = NAV.slice(4)
  const tab = (on: boolean) =>
    `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${on ? 'text-gold' : 'text-slate-500'}`

  return (
    <div className="min-h-dvh">
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col gap-1 border-r border-line bg-panel p-4 md:flex">
        <div className="mb-6"><Brand /></div>
        {NAV.map((n) => (
          <button key={n.id} onClick={() => go(n.id)}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              page === n.id ? 'bg-gold/10 text-gold' : 'text-slate-400 hover:bg-panel2'}`}>
            <n.icon size={18} /> {n.label}
          </button>
        ))}
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-ink/90 px-4 py-3 backdrop-blur md:hidden">
        <Brand />
        <span className="rounded-full border border-gold/40 px-2.5 py-0.5 text-xs text-gold">Demo mode</span>
      </header>

      <main className="px-4 pb-28 pt-5 md:ml-60 md:px-10 md:pb-10">
        <div className="mx-auto max-w-3xl">{children}</div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-panel/95 backdrop-blur md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {main.map((n) => (
          <button key={n.id} onClick={() => go(n.id)} className={tab(page === n.id)}>
            <n.icon size={22} />{n.label.replace(' Studio', '')}
          </button>
        ))}
        <button onClick={() => setMore(true)} className={tab(extra.some((n) => n.id === page))}>
          <Menu size={22} />More
        </button>
      </nav>

      {more && (
        <div className="fixed inset-0 z-50 bg-black/60 md:hidden" onClick={() => setMore(false)}>
          <div className="rise absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-line bg-panel p-4 pb-8"
            onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-display text-lg font-bold">More</span>
              <button onClick={() => setMore(false)} aria-label="Close" className="p-2"><X size={20} /></button>
            </div>
            {extra.map((n) => (
              <button key={n.id} onClick={() => { setMore(false); go(n.id) }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-4 text-left text-base">
                <n.icon size={20} className="text-gold" /> {n.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
