import { createFileRoute } from '@tanstack/react-router'
import { Panel, WallpaperGrid } from '../ui'

export const Route = createFileRoute('/fonds-ecran')({ component: Wallpapers })

function Wallpapers() {
  return (
    <Panel as="h1" title="Big fonds d’écran">
      <p className="mb-3 text-center font-bold">Clique sur un fond pour le télécharger, puis mets-le en fond d’écran !</p>
      <WallpaperGrid />
    </Panel>
  )
}
