import type { ComponentType } from 'react'
import type { Page } from './types'
import { useApp } from './store'
import { Layout } from './Layout'
import Dashboard from './Dashboard'
import ImageStudio from './ImageStudio'
import VideoStudio from './VideoStudio'
import Storyboard from './Storyboard'
import CameraMotion from './CameraMotion'
import MyCreations from './MyCreations'
import Settings from './Settings'

const VIEWS: Record<Page, ComponentType> = {
  dashboard: Dashboard, image: ImageStudio, video: VideoStudio, storyboard: Storyboard,
  camera: CameraMotion, creations: MyCreations, settings: Settings,
}

export default function App() {
  const { page } = useApp()
  const View = VIEWS[page]
  return <Layout><View key={page} /></Layout>
}
