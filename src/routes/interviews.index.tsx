import { Link, createFileRoute } from '@tanstack/react-router'
import { interviews } from '../data'
import { Panel } from '../ui'

export const Route = createFileRoute('/interviews/')({ component: Interviews })

function Interviews() {
  return (
    <Panel as="h1" title="Interviews" tone="black">
      <ul className="grid gap-6 md:grid-cols-2">
        {interviews.map((it, i) => (
          <li key={it.slug}>
            <Link to="/interviews/$slug" params={{ slug: it.slug }} className={`block h-full bg-cream p-3 text-ink transition-transform hover:rotate-0 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
              <img src={it.cover.src} alt={it.cover.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_25%]" />
              <p className="mt-3 font-display text-3xl leading-none">{it.name}</p>
              <p className="mt-2 text-sm italic">« {it.quote} »</p>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
