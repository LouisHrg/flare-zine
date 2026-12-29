import { createFileRoute } from '@tanstack/react-router'
import { Panel } from '../ui'

export const Route = createFileRoute('/presets')({ component: Presets })

const PRESETS = [
  {
    title: 'Preset Quad Cortex',
    desc: 'Le preset Quad Cortex complet utilisé par Louis.',
    href: 'https://cloud.neuraldsp.com/cloud/profile/preset/preset/view/0bb18c5b-be76-4278-8da1-b9f910a3b720',
    cta: 'Ouvrir sur Cortex Cloud',
  },
  {
    title: 'Profil NAM + Impulse Response',
    desc: 'Le profil Neural Amp Modeler utilisé par Swann et l’IR utilisée par Swann et Louis, à télécharger.',
    href: 'https://drive.google.com/drive/folders/1LxVfaK66iW2zZ6XIAppm8MSwmJHUUI0o?usp=sharing',
    cta: 'Ouvrir le Google Drive',
  },
]

function Presets() {
  return (
    <Panel as="h1" title="Presets" tone="black">
      <ul className="grid gap-6 md:grid-cols-2">
        {PRESETS.map((p, i) => (
          <li key={p.href} className={`bg-cream p-5 text-ink shadow-[6px_6px_0_var(--color-yellow)] ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
            <p className="font-display text-sm text-red uppercase">0{i + 1}/</p>
            <h2 className="font-display text-2xl leading-tight uppercase sm:text-3xl">{p.title}</h2>
            <p className="mt-2">{p.desc}</p>
            <a href={p.href} target="_blank" rel="noreferrer" className="tape mt-4 inline-block px-4 py-1 font-display uppercase italic hover:bg-pink">
              {p.cta}&nbsp;↗
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
