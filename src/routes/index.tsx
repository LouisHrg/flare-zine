import { Link, createFileRoute } from '@tanstack/react-router'
import { interviews, lyrics, quiz, ringtoneCategories, tutorials, wallpapers } from '../data'
import { RingtoneBoard } from '../ringtone-board'
import { Panel, ServeBand, Sparkle, Thumb, WallpaperGrid, stars } from '../ui'

export const Route = createFileRoute('/')({ component: Home })

const more = 'mt-auto block w-fit tape px-4 py-1 font-display text-sm uppercase italic hover:bg-pink'

function Home() {
  return (
    <>
      <h1 className="sr-only">FlareZine : fonds d’écran, sonneries et quiz</h1>
      <Cover />
      <div className="grid gap-x-4 md:grid-cols-3">
        <Panel title="Big fonds d’écran">
          <WallpaperGrid items={wallpapers.slice(0, 6)} cols="grid-cols-3" />
          <span className="h-3" />
          <Link to="/fonds-ecran" className={`${more} mx-auto`}>
            Tous les fonds ▸
          </Link>
        </Panel>

        <Panel title="Sonneries" tone="black">
          <ol className="rounded-2xl bg-cream text-ink p-3">
            {ringtoneCategories.flatMap((c) => c.items).slice(0, 12).map((r, i) => (
              <li key={r.code} className="flex items-baseline gap-2 border-b border-ink/15 py-0.5 last:border-0">
                <span className="font-display text-xs text-red">{r.code}</span>
                <span className="text-sm font-bold">{r.title}</span>
                <span className="ml-auto font-display text-xs">{i + 1}</span>
              </li>
            ))}
          </ol>
          <span className="h-3" />
          <Link to="/sonneries" className={`${more} mx-auto`}>
            Toutes les sonneries ▸
          </Link>
        </Panel>

        <Panel title="Le test">
          <div className="relative rounded-2xl bg-cream text-ink p-4 pt-8 text-center">
            <span className="sticker absolute -top-4 -right-3 grid size-14 animate-wiggle place-items-center bg-yellow font-display text-xs text-ink">
              NEW
            </span>
            <p className="font-headline text-2xl leading-tight">{quiz.title}</p>
            <p className="mt-2 text-sm font-bold">{quiz.questions.length} questions pour découvrir le Pibble qui sommeille en toi !</p>
          </div>
          <div className="mt-4 border-2 border-cream/30 bg-ink p-4">
            <p className="font-display text-sm text-yellow uppercase">Question 1 : {quiz.questions[0].q}</p>
            <ul className="mt-2 grid gap-1 text-sm font-bold">
              {quiz.questions[0].a.map(([label], i) => (
                <li key={label}>
                  <span className="text-yellow">{'ABCDEF'[i]}.</span> {label}
                </li>
              ))}
            </ul>
          </div>
          <span className="h-3" />
          <Link to="/quiz" className={`${more} mx-auto`}>
            Fais le test ▸
          </Link>
        </Panel>
      </div>

      <ServeBand />

      <div className="mt-6">
        <RingtoneBoard />
      </div>

      <div className="grid gap-x-4 md:grid-cols-3">
        <Panel title="Interviews" tone="black">
          <ul className="grid gap-2">
            {interviews.map((it) => (
              <li key={it.slug}>
                <Link to="/interviews/$slug" params={{ slug: it.slug }} className="flex items-center gap-3 rounded-2xl bg-cream text-ink p-2 hover:bg-white">
                  <Thumb emoji={it.emoji} bg={it.bg} className="size-14 shrink-0 text-2xl" />
                  <span>
                    <span className="block font-display leading-tight">{it.name}</span>
                    <span className="text-xs font-bold italic">« {it.quote} »</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Tutos">
          <ul className="grid gap-2">
            {tutorials.map((t) => (
              <li key={t.slug}>
                <Link to="/tutos/$slug" params={{ slug: t.slug }} className="flex items-center gap-3 rounded-2xl bg-cream text-ink p-2 hover:bg-white">
                  <Thumb emoji={t.emoji} bg={t.bg} className="size-14 shrink-0 text-2xl" />
                  <span>
                    <span className="block font-display leading-tight">{t.title}</span>
                    <span className="text-xs font-bold">
                      <span className="text-red">{stars(t.level)}</span> · {t.duration}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Lyrics" tone="pink">
          <ul className="grid gap-2">
            {lyrics.map((l) => (
              <li key={l.slug}>
                <Link to="/lyrics/$slug" params={{ slug: l.slug }} className="flex items-center gap-3 rounded-2xl bg-cream text-ink p-2 hover:bg-white">
                  <Thumb emoji={l.emoji} bg={l.bg} className="size-14 shrink-0 rounded-full! text-2xl" />
                  <span>
                    <span className="block font-display leading-tight">{l.title}</span>
                    <span className="text-xs font-bold text-red uppercase">{l.artist}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  )
}

const coverLine = 'font-cond uppercase italic leading-[0.95] [text-shadow:3px_3px_0_#000]'

// 1re de couverture
function Cover() {
  return (
    <section aria-label="Couverture" className="relative mt-6 overflow-hidden border-4 border-cream bg-ink">
      <Link to="/quiz" className="flex flex-wrap items-stretch font-cond text-lg uppercase italic sm:text-2xl">
        <span className="bg-ink px-3 py-1 font-display text-cream">New!</span>
        <span className="flex-1 bg-cream px-3 py-1 text-lilac">
          Exclusif dans ce zine <span className="bg-lilac px-2 text-cream">Le test : quel Pibble es-tu ?</span>
        </span>
      </Link>

      <div className="relative px-4 pt-2 sm:px-8">
        <Sparkle className="absolute top-2 left-1/2 w-10 text-cream sm:w-16" />
        <Sparkle className="absolute top-16 right-4 w-14 text-cream sm:right-10 sm:w-24" />
        <p aria-hidden className="font-display text-[clamp(4rem,16vw,11rem)] leading-[0.85] text-cream uppercase italic [text-shadow:0.06em_0.05em_0_var(--color-lilac)]">
          Flare
        </p>
        <p className="flex flex-wrap items-baseline gap-x-6">
          <span className="font-display text-3xl text-cream uppercase italic [text-shadow:3px_3px_0_var(--color-lilac)] sm:text-5xl">Magazine</span>
          <span className="font-cond text-sm tracking-wide uppercase sm:text-base">Numéro #01 — 27 janvier 2027 — Prix libre</span>
        </p>
      </div>

      <div className="mt-4 grid gap-8 bg-[linear-gradient(180deg,#0000_35%,#000a),url(/cover.jpg)] bg-cover bg-center px-4 pt-10 pb-6 [text-shadow:2px_2px_0_#000] sm:px-8 md:min-h-[42rem] md:grid-cols-[1fr_auto]">
        <div>
          <Link to="/interviews" className="inline-block -rotate-3 rounded-[50%] border-2 border-cream bg-purple px-6 py-2 font-cond text-2xl uppercase italic sm:text-3xl">
            Interviews!
          </Link>
          <ul className="mt-3 text-xl sm:text-2xl">
            {interviews.map((it, i) => (
              <li key={it.slug}>
                <Link to="/interviews/$slug" params={{ slug: it.slug }} className={`hover:underline ${i % 2 ? 'text-yellow' : ''}`}>
                  {it.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 -rotate-6">
            <p className={`${coverLine} text-3xl text-yellow sm:text-5xl`}>Premier EP!</p>
            <p className={`${coverLine} text-5xl sm:text-7xl`}>Flare release</p>
            <p className={`${coverLine} mt-2 max-w-xl text-2xl text-yellow sm:text-3xl`}>
              ‘I hope you’ll find a glimmer of light in everything I couldn’t give you’
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-end gap-6 md:items-end md:text-right">
          <div>
            <Link to="/fonds-ecran" className={`${coverLine} block text-6xl text-yellow not-italic hover:text-cream sm:text-8xl`}>
              Poster
            </Link>
            <p className={`${coverLine} text-xl text-lilac sm:text-2xl`}>
              <Link to="/lyrics" className="hover:text-cream">Lyrics</Link> – <Link to="/tutos" className="hover:text-cream">Tutoriels</Link>
              <br />
              <Link to="/sonneries" className="hover:text-cream">Surprises</Link> – <Link to="/quiz" className="hover:text-cream">Jeu</Link> …
            </p>
          </div>
          <div className="w-52 bg-cream p-2 text-center [text-shadow:none] text-[10px] leading-tight text-ink">
            <div aria-hidden className="h-12 bg-[repeating-linear-gradient(90deg,#000_0_2px,#fff_2px_3px,#000_3px_4px,#fff_4px_7px,#000_7px_10px,#fff_10px_11px,#000_11px_12px,#fff_12px_15px)]" />
            <p className="mt-1">ISSUE NO 0001</p>
            <p>JANUARY 27, 2027</p>
            <p>FR: € – free price</p>
          </div>
        </div>
      </div>
    </section>
  )
}
