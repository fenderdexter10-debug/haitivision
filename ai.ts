// ─────────────────────────────────────────────────────────────
// COUCHE IA — le seul fichier à modifier pour brancher de vrais moteurs.
// Toute l'app appelle `ai.generateImages / generateVideo / generateStoryboard`.
// Mission 1 : `demoProvider` (aucune API, aucun coût).
// Plus tard : créer un `realProvider` qui respecte AIProvider, puis changer la dernière ligne.
// ─────────────────────────────────────────────────────────────
import type { ImageRequest, Scene, StoryboardRequest, VideoRequest } from '../types'

export interface AIProvider {
  name: string
  generateImages(r: ImageRequest): Promise<string[]>
  generateVideo(r: VideoRequest): Promise<{ poster: string }>
  generateStoryboard(r: StoryboardRequest): Promise<Scene[]>
}

export const FORMATS: Record<string, [number, number]> = {
  '1:1': [800, 800], '4:5': [800, 1000], '9:16': [720, 1280], '16:9': [1280, 720],
}
export const uid = () => Math.random().toString(36).slice(2, 10)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function rng(seed: string) {
  let s = 2166136261
  for (const c of seed) { s ^= c.charCodeAt(0); s = Math.imul(s, 16777619) }
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1000) / 1000 }
}

/** Image de démonstration : paysage stylisé généré localement (SVG). */
export function demoArt(seed: string, format = '1:1'): string {
  const [w, h] = FORMATS[format] ?? [800, 800]
  const r = rng(seed)
  const a = Math.floor(r() * 360)
  const b = (a + 40 + Math.floor(r() * 120)) % 360
  let hills = ''
  for (let i = 0; i < 4; i++) {
    const y = h * (0.52 + i * 0.1)
    let d = `M0 ${h} L0 ${y}`
    for (let x = 0; x <= w; x += w / 6) d += ` L${x} ${y - r() * h * 0.14}`
    hills += `<path d="${d} L${w} ${h} Z" fill="hsl(${b} 38% ${15 - i * 3}%)"/>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${a} 65% 16%)"/><stop offset="1" stop-color="hsl(${b} 75% 46%)"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><circle cx="${w * (0.25 + r() * 0.5)}" cy="${h * 0.38}" r="${Math.min(w, h) * 0.13}" fill="hsl(${a + 30} 100% 72%)"/>${hills}</svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}

const SHOTS = ['Wide establishing', 'Medium shot', 'Close-up', 'Low angle', 'Tracking shot', 'Over the shoulder', 'Aerial', 'Final reveal']

export const demoProvider: AIProvider = {
  name: 'Demo (local)',
  async generateImages({ prompt, format, count }) {
    await wait(1600)
    return Array.from({ length: count }, (_, i) => demoArt(prompt + i + Date.now(), format))
  },
  async generateVideo({ prompt, format, source }) {
    await wait(2400)
    return { poster: source ?? demoArt(prompt, format) }
  },
  async generateStoryboard({ idea, scenes, format }) {
    await wait(1800)
    return Array.from({ length: scenes }, (_, i) => ({
      id: uid(),
      title: `Scene ${i + 1}`,
      description: `${idea} (part ${i + 1} of ${scenes})`,
      shot: SHOTS[i % SHOTS.length],
      thumb: demoArt(idea + i, format),
    }))
  },
}

export const ai: AIProvider = demoProvider
