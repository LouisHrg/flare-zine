import { createFileRoute } from '@tanstack/react-router'
import { lyrics } from '../data'

export const Route = createFileRoute('/lyrics/')({ component: Lyrics })

// Layout after the zine "Lyrics" double page (native/09 and 10): pink left page, black right page, scanned papers and tapes
const song = (slug: string) => lyrics.find((l) => l.slug === slug)!

// Scanned paper stretched behind its text
const paper = (name: string) => ({ background: `url(/zine/${name}.webp) center / 100% 100% no-repeat` })
const title = 'relative z-10 w-fit bg-no-repeat text-2xl tracking-[0.2em] uppercase'

function Stanzas({ slug, className = '' }: { slug: string; className?: string }) {
  return (
    <div className={`grid gap-4 font-body text-sm leading-snug [overflow-wrap:anywhere] ${className}`}>
      {song(slug).stanzas.map((s, i) => (
        <p key={i}>
          {s.map((line, j) => (
            <span key={j} className="block">
              {line}
            </span>
          ))}
        </p>
      ))}
    </div>
  )
}

const Pic = ({ name, alt = '', className = '' }: { name: string; alt?: string; className?: string }) => (
  <img src={`/zine/${name}.webp`} alt={alt} loading="lazy" className={className} />
)

function Lyrics() {
  return (
    <article className="mt-4 grid overflow-x-clip">
      <h1 className="sr-only">Lyrics</h1>

      {/* Left page: pink */}
      <div className="grid gap-10 bg-[#ec5c96] p-3 pb-12 sm:p-8 lg:grid-cols-2">
        <section id="limerence" aria-label="Limerence" className="relative scroll-mt-6">
          <h2 style={paper('tape-white')} className={`${title} ml-[18%] px-10 pt-14 pb-5 text-[#ec5c96]`}>Limerence</h2>
          <div style={paper('paper-black')} className="-mt-6 pt-12 pr-[9%] pb-16 pl-[27%]">
            <Stanzas slug="limerence" className="font-bold" />
          </div>
          <Pic name="pola-trio" alt="Leo, Swann et Louis dans la rue, de nuit" className="relative -mt-10 w-full drop-shadow-[4px_6px_6px_#0008]" />
          <Pic name="pin" className="absolute right-[8%] bottom-[30%] z-10 hidden w-1/4 sm:block" />
        </section>

        <div className="grid content-start">
          <Pic name="blah" alt="Dessin « BLAH BLAH BLAH » d’une fille qui fume et fait un doigt" className="w-full drop-shadow-[4px_6px_6px_#0005]" />
          <section id="mono-no-aware" aria-label="物の哀れ" lang="ja" className="relative -mt-[28%] scroll-mt-6 sm:ml-[14%]">
            <h2 style={paper('tape-yellow')} className={`${title} ml-[28%] px-10 py-3 text-3xl tracking-normal text-white`}>物の哀れ</h2>
            <div style={paper('paper-burnt')} className="-mt-4 py-14 pr-[8%] pl-[36%] text-ink">
              <Stanzas slug="mono-no-aware" className="font-bold" />
            </div>
          </section>
        </div>
      </div>

      {/* Right page: black */}
      <div className="grid gap-x-8 gap-y-10 bg-[#0c0e0f] p-3 pb-12 sm:p-8 lg:grid-cols-[3fr_2fr]">
        <section id="deathrow" aria-label={song('deathrow').title} className="relative scroll-mt-6">
          <Pic name="are-they-holding" alt="Are they holding?" className="w-3/5" />
          <div className="relative z-10 -mt-10 w-4/5 max-w-md">
            <Pic name="tape-pink" className="w-full" />
            <h2 className="absolute top-[52%] left-[32%] w-[62%] text-lg leading-tight tracking-[0.1em] text-[#ec5c96] uppercase sm:text-2xl lg:text-lg xl:text-2xl">{song('deathrow').title}</h2>
            <Pic name="stars-silver" className="absolute top-[35%] -left-2 w-1/3" />
          </div>
          <div style={paper('paper-deathrow')} className="-mt-6 ml-[14%] pt-14 pr-[30%] pb-16 pl-6 sm:mr-[6%]">
            <Stanzas slug="deathrow" className="font-bold [text-shadow:0_1px_3px_#000,0_0_8px_#0008]" />
          </div>
          <Pic name="pola-table" alt="Louis, Jeanne et Swann attablés, doigts en cœur" className="relative -mt-8 w-full" />
        </section>

        <section id="feed" aria-label={song('feed').title} className="scroll-mt-6">
          <div style={paper('paper-torn')} className="ml-auto w-3/4 px-8 py-4">
            <Pic name="lyrics-hand" className="mx-auto w-3/4" />
          </div>
          <Pic name="stars-yellow" className="mt-4 w-24" />
          <h2 className="mt-2 px-2 text-2xl leading-tight tracking-[0.15em] text-balance text-[#ec5c96] uppercase">{song('feed').title}</h2>
          <div className="mt-2 bg-[linear-gradient(#0c0e0f_55%,transparent),url(/zine/halftone.webp)] bg-cover bg-bottom p-2 pb-24">
            <Stanzas slug="feed" className="font-bold [text-shadow:0_1px_3px_#000]" />
          </div>
        </section>
        <Pic name="pola-night" alt="FLARE au complet, de nuit" className="mx-auto w-full max-w-3xl lg:col-span-2 lg:-mt-24" />
      </div>
    </article>
  )
}
