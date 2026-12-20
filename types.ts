export type Page = 'dashboard' | 'image' | 'video' | 'storyboard' | 'camera' | 'creations' | 'settings'
export type Kind = 'image' | 'video' | 'storyboard'

export interface Scene { id: string; title: string; description: string; shot: string; thumb: string }

export interface Creation {
  id: string
  kind: Kind
  title: string
  prompt: string
  format: string
  createdAt: number
  thumb: string
  motion?: string
  duration?: number
  scenes?: Scene[]
  favorite?: boolean
}

export interface ImageRequest { prompt: string; format: string; count: number; source?: string }
export interface VideoRequest { prompt: string; format: string; motion: string; duration: number; source?: string }
export interface StoryboardRequest { idea: string; scenes: number; format: string }
