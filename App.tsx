import type { ComponentType } from 'react'
import type { Page } from './types'
import { useApp } from './store'
import { Layout } from './components/Layout'
import Dashboard from './pages/Dashboard'
import ImageStudio from './pages/ImageStudio'
import VideoStudio from './pages/VideoStudio'
import Storyboard from './pages/Storyboard'
import CameraMotion from './pages/CameraMotion'
import MyCreations from './pages/MyCreations'
import Settings from './pages/Settings'

const VIEWS: Record<Page, ComponentType> = {
  dashboard: Dashboard, image: ImageStudio, video: VideoStudio, storyboard: Storyboard,
  camera: CameraMotion, creations: MyCreations, settings: Settings,
}

export default function App() {
  const { page } = useApp()
  const View = VIEWS[page]
  return <Layout><View key={page} /></Layout>
}
