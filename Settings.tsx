import { useState } from 'react'
import { ai } from '../services/ai'
import { useApp } from '../store'
import { Button, Card, Label, PageHeader, Segmented } from '../components/ui'
import { FORMAT_OPTIONS } from '../data/options'

export default function Settings() {
  const { settings, setSettings, items, clear } = useApp()
  const [sure, setSure] = useState(false)
  return (
    <div className="space-y-5">
      <PageHeader title="Settings" sub="Preferences are stored on this device only." />
      <Card className="space-y-4">
        <div><Label>Default format</Label>
          <Segmented value={settings.format} options={FORMAT_OPTIONS} onChange={(format) => setSettings({ ...settings, format })} /></div>
        <label className="flex items-center justify-between gap-4">
          <span><span className="block font-medium">Animations</span><span className="text-xs text-slate-400">Turn off to save battery</span></span>
          <input type="checkbox" checked={settings.animations} className="h-6 w-6 accent-gold"
            onChange={(e) => setSettings({ ...settings, animations: e.target.checked })} />
        </label>
      </Card>
      <Card className="space-y-2">
        <Label>AI engines</Label>
        <div className="flex justify-between text-sm"><span>Image engine</span><span className="text-gold">{ai.name}</span></div>
        <div className="flex justify-between text-sm"><span>Video engine</span><span className="text-gold">{ai.name}</span></div>
        <p className="text-xs text-slate-500">Real engines will be connected in a later mission, in src/services/ai.ts.</p>
      </Card>
      <Card className="space-y-3">
        <Label>Storage</Label>
        <p className="text-sm text-slate-400">{items.length} creation{items.length === 1 ? '' : 's'} saved on this device.</p>
        {sure ? (
          <div className="flex gap-2">
            <Button className="flex-1 bg-coral text-ink" onClick={() => { clear(); setSure(false) }}>Yes, delete all</Button>
            <Button variant="ghost" className="flex-1" onClick={() => setSure(false)}>Cancel</Button>
          </div>
        ) : <Button variant="ghost" className="w-full" disabled={!items.length} onClick={() => setSure(true)}>Delete all creations</Button>}
      </Card>
      <p className="text-center text-xs text-slate-500">HaitiVision AI · version 0.1 (Mission 1)</p>
    </div>
  )
}
