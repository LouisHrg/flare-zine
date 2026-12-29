import { Link, createFileRoute } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import { interviews, wallpapers } from '../data'
import { NAV } from '../pages'
import { RingtoneBoard } from '../ringtone-board'
import { Panel, Pill, ServeBand, WallpaperGrid } from '../ui'

export const Route = createFileRoute('/')({ component: Home })

const more = 'tape mx-auto mt-4 block w-fit px-4 py-1 font-display text-sm uppercase italic hover:bg-pink'

function Home() {
  return (
    <>
      <h1 className="sr-only">FlareZine : le magazine de FLARE</h1>
      <Desk />
      <ThisWeek />

      <div className="grid items-start gap-x-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <Panel title="Wallpapers" tone="sky">
            <WallpaperGrid items={wallpapers.slice(0, 4)} cols="grid-cols-2 sm:grid-cols-4" />
            <Link to="/fonds-ecran" className={more}>
              Tous les fonds ▸
            </Link>
          </Panel>
          <ServeBand />
        </div>
        <a href="https://flarehc.fr/" className="mt-10 block">
          <img src="/zine/flagrance.webp" alt="Publicité : Jus de Flare, le nouveau parfum pour homme, par Flagrance" loading="lazy" className="w-full" />
        </a>
      </div>

      <Pill className="mt-10 mb-4">Ringtones</Pill>
      <RingtoneBoard />
    </>
  )
}

const line = 'font-display uppercase italic leading-[0.95] [text-shadow:3px_3px_0_#000]'

// Zine objects lying around the cover, one per page. Wide screens only: the cover fills phones on its own.
const OBJECTS = [
  { ...page('/groupe'), imgs: ['/zine/pola-night.webp'], at: 'top-[7%] left-[1%] w-[min(23%,30vh)] -rotate-6', drift: '-90px' },
  { ...page('/sonneries'), imgs: ['/zine/nokia-3310.webp'], at: 'top-[36%] left-[6%] w-[min(12%,13vh)] -rotate-3', drift: '-220px' },
  { ...page('/lyrics'), imgs: ['/zine/k7.webp'], at: 'bottom-[5%] left-[2%] w-[min(18%,28vh)] rotate-6', drift: '-140px' },
  { ...page('/interviews'), imgs: ['/zine/harshivv-cutout.webp'], at: 'top-[5%] right-[3%] w-[19%]', drift: '-200px' },
  { ...page('/fonds-ecran'), imgs: ['/wallpapers/7.webp', '/wallpapers/9.webp', '/wallpapers/14.webp', '/wallpapers/22.webp'], at: 'top-[45%] right-[6%] w-[5%] [--ratio:2/3] [--pivot:165%] [--step:15deg] xl:right-[9%] xl:w-[min(8%,12vh)]', drift: '-80px' },
  { ...page('/quiz'), imgs: ['/zine/hampib.webp', '/zine/chillpib.webp', '/zine/turtlepib.webp', '/zine/fibble.webp'], at: 'right-[6%] bottom-[8%] w-[6%] [--pivot:200%] [--step:20deg] xl:right-[9%] xl:w-[min(8%,12vh)]', drift: '-170px' },
]

function page(to: string) {
  return NAV.find((n) => n.link.to === to)!
}

// Prints held like a hand of cards, spreading wider on hover
function Fan({ imgs }: { imgs: string[] }) {
  return (
    <div className="grid [--spread:1] group-hover:[--spread:1.15] group-focus-visible:[--spread:1.15]">
      {imgs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          style={{ rotate: `calc(var(--step) * var(--spread) * ${i - (imgs.length - 1) / 2})` }}
          className="aspect-[var(--ratio,auto)] w-full origin-[50%_var(--pivot)] object-cover border-3 border-white shadow-[3px_5px_10px_#000a] transition-[rotate] duration-300 [grid-area:1/1]"
        />
      ))}
    </div>
  )
}

// First screen: the whole cover, at printed proportions, on a desk of objects
function Desk() {
  return (
    <div className="relative mt-2 lg:-mt-2 lg:ml-[calc(50%-(100vw-17rem)/2)] lg:grid lg:h-dvh lg:min-h-[36rem] lg:w-[calc(100vw-17rem)] lg:place-items-center lg:overflow-clip">
      <img src="/zine/cover.webp" alt="" className="absolute inset-0 hidden size-full scale-110 object-cover opacity-35 blur-2xl lg:block" />
      {OBJECTS.map((o) => (
        <Link key={o.label} {...o.link} aria-label={o.label} style={{ '--drift': o.drift } as CSSProperties} className={`drift group absolute hidden hover:z-20 focus-visible:z-20 lg:block ${o.at}`}>
          {o.imgs.length > 1 ? (
            <Fan imgs={o.imgs} />
          ) : (
            <img src={o.imgs[0]} alt="" className="w-full drop-shadow-[6px_10px_10px_#000a] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
          )}
          <span className="tape absolute top-1/2 left-1/2 -translate-1/2 px-3 py-1 font-display text-xl whitespace-nowrap uppercase italic opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {o.label}
          </span>
        </Link>
      ))}
      <Cover />
    </div>
  )
}

const lift = 'transition-transform duration-300 hover:z-10 hover:scale-110 hover:-rotate-3 focus-visible:z-10 focus-visible:scale-110'

// 1re de couverture, after native/00_Cover.psd
function Cover() {
  return (
    <section aria-label="Couverture" className="@container relative z-10 overflow-hidden bg-[#0c0e0f] lg:w-[calc((100dvh-2rem)/1.53)] lg:min-w-[22rem] lg:shadow-[12px_16px_30px_#000c]">
      <Link to="/quiz" className="flex items-stretch font-display text-[3.4cqw] uppercase">
        <span className="bg-purple px-[2cqw] py-[1cqw] italic">New!</span>
        <span className="flex-1 bg-lilac px-[2cqw] py-[1cqw] text-right">
          <span className="text-purple">Exclusif dans ce zine</span> porte-clé médaillon de Fibble !
        </span>
      </Link>

      <div className="relative z-10 flex items-end px-[3cqw] pt-[1cqw]">
        <Link to="/quiz" aria-label="Fibble : Quiz" className={`w-[13cqw] self-center ${lift}`}>
          <img src="/zine/fibble-keychain.webp" alt="" className="w-full" />
        </Link>
        <div className="flex-1">
          <img src="/zine/wordmark.webp" alt="FLARE" className="-mb-[7cqw] w-full drop-shadow-[0.6cqw_0.6cqw_0_var(--color-lilac)]" />
          <p className="flex items-baseline gap-[4cqw] pb-[1.5cqw] font-display uppercase">
            <span className="text-[6cqw] leading-none italic">Magazine</span>
            <span className="text-[2.2cqw]">Numéro #01 - 27 janvier 2027 €prix libre</span>
          </p>
        </div>
      </div>

      <div className="relative">
        <img src="/zine/cover.webp" alt="Les cinq membres de FLARE en cercle, vus du dessous" width={1500} height={2251} className="aspect-[2598/2866] w-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#000c,transparent_45%)]" />

        <div className="absolute top-[29%] left-[3%]">
          <Link to="/interviews" className="inline-block rounded-[50%] bg-purple px-[4cqw] py-[2.4cqw] font-display text-[4.6cqw] leading-none uppercase italic hover:text-yellow">
            Interviews!
          </Link>
          <ul className="mt-[1.5cqw] text-[3.4cqw] leading-tight font-bold [text-shadow:2px_2px_0_#000]">
            {interviews.map((it, i) => (
              <li key={it.slug}>
                <Link to="/interviews/$slug" params={{ slug: it.slug }} className={`hover:underline ${i % 2 ? 'text-yellow' : ''}`}>
                  {it.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/lyrics" className="absolute bottom-[16%] left-[4%] block origin-bottom-left -rotate-10 hover:text-yellow">
          <span className={`${line} block pl-[4cqw] text-[7cqw] text-yellow`}>Premier EP!</span>
          <span className={`${line} block text-[14cqw]`}>Flare release</span>
          <span className={`${line} block max-w-[76cqw] text-[5.2cqw] text-yellow`}>‘I hope you’ll find a glimmer of light in everything I couldn’t give you’</span>
        </Link>

        <div className="absolute right-[3%] bottom-[3%] left-[3%] flex items-end justify-between gap-[2cqw]">
          <div className="w-[21cqw] bg-white p-[1cqw] text-center text-[1.5cqw] leading-tight text-ink">
            <div aria-hidden className="h-[5cqw] bg-[repeating-linear-gradient(90deg,#000_0_2px,#fff_2px_3px,#000_3px_4px,#fff_4px_7px,#000_7px_10px,#fff_10px_11px)]" />
            ISSUE NO 0001
            <br />
            JANUARY 27. 2027
            <br />
            FR: € - free price
          </div>
          <p className={`${line} flex-1 text-[4cqw] text-lilac not-italic`}>
            <Link to="/fonds-ecran" className="block text-[10cqw] text-yellow hover:text-cream">
              Poster
            </Link>
            <Link to="/lyrics" className="hover:text-cream">Lyrics</Link> - <Link to="/matos" className="hover:text-cream">Tutoriels</Link>
            <br />
            <Link to="/sonneries" className="hover:text-cream">Surprises</Link> - <Link to="/quiz" className="hover:text-cream">Jeu</Link> ...
          </p>
          <div className="relative h-[27cqw] w-[34cqw]">
            <Link to="/groupe" aria-label="Meet the band" className={`absolute top-0 left-[4cqw] w-[20cqw] ${lift}`}><img src="/zine/live.webp" alt="" className="w-full" /></Link>
            <Link to="/lyrics" aria-label="Lyrics" className={`absolute top-0 right-0 w-[15cqw] ${lift}`}><img src="/zine/ep.webp" alt="" className="w-full" /></Link>
            <a href="https://flarehc.fr/" aria-label="flarehc.fr" className={`absolute right-0 bottom-0 w-[19cqw] ${lift}`}><img src="/zine/logo-chrome.webp" alt="" className="w-full" /></a>
            <Link to="/fonds-ecran" aria-label="Poster" className={`absolute bottom-0 left-0 w-[17cqw] ${lift}`}><img src="/zine/poster.webp" alt="" className="w-full" /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const tag = 'absolute bottom-[4%] left-[4%] text-lg leading-none uppercase [text-shadow:2px_2px_0_#000] sm:text-2xl'
const pageNo = 'block normal-case font-display text-2xl sm:text-3xl'

// "This week" collage, after native/02_Sommaire.psd
function ThisWeek() {
  return (
    <section aria-label="This week" className="relative mt-16 border-b-[14px] border-[#ededed] bg-ink">
      <Pill className="absolute -top-8 left-2 z-20 -rotate-6! text-4xl! sm:text-6xl!">This week</Pill>
      <div className="grid grid-cols-2 sm:grid-cols-3">
        <Link to="/interviews/$slug" params={{ slug: 'harshivv' }} className="relative z-10 pt-8 transition-transform hover:rotate-2">
          <img src="/zine/week-harshivv.webp" alt="" className="w-full" />
          <img src="/zine/harshivv-cutout.webp" alt="" className="absolute top-[35%] -left-1 w-[62%]" />
          <span className="absolute right-[12%] bottom-[20%] text-lg leading-none uppercase sm:text-2xl">
            Harshivv <span className={pageNo}>p15</span>
          </span>
        </Link>
        <Link to="/lyrics" className="relative z-10 mx-auto w-[85%] self-center transition-transform hover:-rotate-2">
          <img src="/zine/ep.webp" alt="" className="w-full" />
          <span className={`${tag} top-[8%] bottom-auto left-[8%]`}>
            Lyrics <span className={pageNo}>p09</span>
          </span>
        </Link>
        <div className="relative z-10 mx-auto hidden w-[75%] self-center sm:block">
          <img src="/zine/mala-fama.webp" alt="Mala Fama, Paris" className="w-full" />
        </div>
      </div>
      <Link to="/groupe" className="relative block sm:-mt-24">
        <img src="/zine/week-band.webp" alt="" className="w-full" />
        <span className={`${tag} left-auto right-[4%]`}>
          Flare <span className={pageNo}>p03</span>
        </span>
      </Link>
      <Link to="/interviews/$slug" params={{ slug: 'cuntroach' }} className="relative z-10 block border-2 border-cream sm:absolute sm:bottom-0 sm:left-0 sm:w-[42%]">
        <img src="/zine/week-cuntroach.webp" alt="" className="w-full" />
        <span className={tag}>
          Cuntroach <span className={pageNo}>p11</span>
        </span>
      </Link>
    </section>
  )
}
