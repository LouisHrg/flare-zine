import { createFileRoute } from '@tanstack/react-router'
import { BassAd, Panel, WallpaperGrid } from '../ui'

export const Route = createFileRoute('/fonds-ecran')({ component: Wallpapers })

function Wallpapers() {
  return (
    <>
    <Panel as="h1" title="Wallpapers" tone="sky">
      <p className="mb-3 text-center font-bold">Si jamais t’as un super téléphone couleur alors prend toi un de nos wallpaper exclusif. Traîte ton tel’ comme, tes teesh</p>
      <WallpaperGrid />
    </Panel>
    <BassAd />
    </>
  )
}
