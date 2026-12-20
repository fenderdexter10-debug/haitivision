import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Creation, Page } from './types'
import { uid } from './services/ai'

export const PAGES: Page[] = ['dashboard', 'image', 'video', 'storyboard', 'camera', 'creations', 'settings']
export interface Settings { animations: boolean; format: string }

const load = <T,>(k: string, d: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d } catch { return d }
}
const save = (k: string, v: unknown) => {
  try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* stockage plein : on ignore */ }
}
const parse = (): Page => {
  const h = location.hash.slice(1) as Page
  return PAGES.includes(h) ? h : 'dashboard'
}

interface Ctx {
  page: Page
  go: (p: Page) => void
  items: Creation[]
  add: (c: Omit<Creation, 'id' | 'createdAt'>) => void
  remove: (id: string) => void
  toggleFav: (id: string) => void
  clear: () => void
  settings: Settings
  setSettings: (s: Settings) => void
  motion: string
  setMotion: (m: string) => void
  source?: string
  setSource: (s?: string) => void
}

const C = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(C)

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>(parse)
  const [items, setItems] = useState<Creation[]>(() => load('hv.items', []))
  const [settings, setSettings] = useState<Settings>(() => load('hv.settings', { animations: true, format: '16:9' }))
  const [motion, setMotion] = useState('push')
  const [source, setSource] = useState<string>()

  useEffect(() => {
    const f = () => { setPage(parse()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  useEffect(() => { save('hv.items', items) }, [items])
  useEffect(() => {
    save('hv.settings', settings)
    document.documentElement.classList.toggle('calm', !settings.animations)
  }, [settings])

  const value: Ctx = {
    page, items, settings, setSettings, motion, setMotion, source, setSource,
    go: (p) => { window.location.hash = p },
    add: (c) => setItems((p) => [{ ...c, id: uid(), createdAt: Date.now() }, ...p]),
    remove: (id) => setItems((p) => p.filter((i) => i.id !== id)),
    toggleFav: (id) => setItems((p) => p.map((i) => (i.id === id ? { ...i, favorite: !i.favorite } : i))),
    clear: () => setItems([]),
  }
  return <C.Provider value={value}>{children}</C.Provider>
}
