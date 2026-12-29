import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Fragment } from 'react'
import { interviews, type Interview } from '../data'
import { backLink } from '../ui'

export const Route = createFileRoute('/interviews/$slug')({
  loader: ({ params }) => {
    const it = interviews.find((i) => i.slug === params.slug)
    if (!it) throw notFound()
    return it
  },
  component: InterviewPage,
})

// One look per zine spread
const THEMES = {
  cuntroach: { page: 'bg-[#0f1213]', logo: '/zine/cuntroach-logo.webp', frame: 'border-4 border-[#d0479f]', accent: 'text-[#8dc63f]' },
  harshivv: { page: 'bg-[#0d0f12]', logo: '/zine/harshivv-logo.webp', frame: 'border-3 border-white', accent: 'text-white' },
} as const

const TILT = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-3', 'rotate-1']

function Photo({ p, frame, tilt, className = '' }: { p: Interview['photos'][number]; frame: string; tilt: string; className?: string }) {
  return (
    <figure className={`relative break-inside-avoid ${tilt} ${className}`}>
      <img src={p.src} alt={p.alt} loading="lazy" className={`w-full shadow-[6px_6px_0_#000a] ${frame}`} />
      {p.caption && <figcaption className="absolute bottom-3 left-3 max-w-[80%] bg-ink/90 px-2 py-1 text-xs text-cream">{p.caption}</figcaption>}
    </figure>
  )
}

function InterviewPage() {
  const it = Route.useLoaderData()
  const t = THEMES[it.slug as keyof typeof THEMES] ?? THEMES.harshivv
  const name = it.name.toUpperCase()
  const [hero1, hero2, ...rest] = it.photos
  // Spread the other photos through the Q&A, after every 2 questions
  const photoAfter = new Map(rest.map((p, i) => [i * 2 + 1, p]))
  const quoteAfter = Math.floor(it.qa.length / 2) - 1

  return (
    <article className={`mt-4 overflow-x-clip p-4 text-cream sm:p-8 ${t.page}`}>
      <Link to="/interviews" className={backLink}>
        ◂ Toutes les interviews
      </Link>

      {/* Title + intro */}
      <header className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
        <h1>
          <img src={t.logo} alt={it.name} className="w-full max-w-3xl" />
        </h1>
        <p className="-rotate-2 text-lg leading-snug sm:text-xl">{it.intro}</p>
      </header>

      {/* Hero collage */}
      <div className="mt-10 grid items-center gap-6 md:grid-cols-[1.3fr_1fr]">
        <img src={it.cover.src} alt={it.cover.alt} className="w-full shadow-[8px_8px_0_#000]" />
        <div className="grid gap-6">
          {hero1 && <Photo p={hero1} frame={t.frame} tilt={TILT[0]} />}
          {hero2 && <Photo p={hero2} frame={t.frame} tilt={TILT[1]} className="md:-ml-10" />}
        </div>
      </div>

      {/* Q&A in newspaper columns, like the zine */}
      <div className="mt-12 gap-8 text-sm leading-relaxed md:columns-2 xl:columns-3">
        {it.qa.map(([q, a], i) => (
          <Fragment key={q}>
            <div className="mb-6">
              <p className="font-bold">
                <span className="text-yellow">FLARE :</span> {q}
              </p>
              {a.split('\n\n').map((para, j) => (
                <p key={j} className="mt-2">
                  {j === 0 && <span className="font-bold text-yellow">{name} : </span>}
                  {para}
                </p>
              ))}
            </div>
            {i === quoteAfter && (
              <blockquote className="my-10 text-center [column-span:all]">
                <p className={`font-quote text-4xl leading-tight uppercase sm:text-6xl ${t.accent}`}>“{it.quote}”</p>
                <footer className={`mt-2 text-2xl text-yellow uppercase italic`}>{it.name}</footer>
              </blockquote>
            )}
            {photoAfter.has(i) && <Photo p={photoAfter.get(i)!} frame={t.frame} tilt={TILT[(i + 2) % TILT.length]} className="mb-8" />}
          </Fragment>
        ))}
      </div>

      {/* Last question as SMS on the zine's old phone */}
      {it.sms && (
        <div className="relative mx-auto mt-12 grid max-w-2xl items-start sm:grid-cols-[1fr_1.4fr]">
          <img src="/zine/nokia.webp" alt="" loading="lazy" className="mx-auto w-56 sm:w-full" />
          <div className="relative z-10 -mt-72 grid gap-4 text-base leading-snug text-ink sm:mt-[20%] sm:-ml-24">
            <p className="w-4/5 -rotate-6 rounded-3xl bg-[#d5dac0] p-5 shadow-[inset_0_0_18px_#0004,0_0_16px_#fff8]">
              <b>FLARE :</b> {it.sms[0]}
            </p>
            <p className="-rotate-6 rounded-3xl bg-[#d5dac0] p-5 shadow-[inset_0_0_18px_#0004,0_0_16px_#fff8] sm:ml-8">
              <b>{name} :</b> {it.sms[1]}
            </p>
          </div>
        </div>
      )}
    </article>
  )
}
