import { HeadContent, Link, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'
import { useRef } from 'react'
import { NAV, PAGES, pageIndex } from '../pages'
import css from '../styles.css?url'
import { Logo } from '../ui'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'FlareZine - fonds d’écran, sonneries & quiz' },
    ],
    links: [
      { rel: 'stylesheet', href: css },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inconsolata:wght@400;700&display=swap',
      },
    ],
  }),
  shellComponent: Shell,
  component: Layout,
})

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

const CREDITS = [
  { title: 'Flarezine editorial', links: [['Insta-flare.hc', 'https://instagram.com/flare.hc'], ['Website-flarehc.fr', 'https://flarehc.fr/'], ['flare.hc@proton.me', 'mailto:flare.hc@proton.me']] },
  { title: 'Cuntroach', links: [['Insta-cvnt.roach', 'https://instagram.com/cvnt.roach'], ['cuntroachprog@proton.me', 'mailto:cuntroachprog@proton.me']] },
  { title: 'Mala Fama', links: [['Insta-malafamapunx', 'https://instagram.com/malafamapunx']] },
  { title: 'Harshivv', links: [['Insta-harshivvvv', 'https://instagram.com/harshivvvv'], ['TikTok-@harshivvvv', 'https://tiktok.com/@harshivvvv'], ['Website-harshivv.myportfolio.com', 'https://harshivv.myportfolio.com']] },
  { title: 'Mathieu Lecomte', links: [['Insta-otizum', 'https://instagram.com/otizum'], ['Website-mathieulecomte.fr', 'https://mathieulecomte.fr']] },
  { title: 'Louis', links: [['Insta-glt_louis_', 'https://instagram.com/glt_louis_'], ['Website-gltlouis.myportfolio.com', 'https://gltlouis.myportfolio.com']] },
]

function Contents({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  return (
    <ul className={className}>
      {NAV.map((n) => (
        <li key={n.label}>
          <Link {...n.link} onClick={onNavigate} className="flex items-baseline gap-2 font-display uppercase hover:text-yellow [&.active]:text-yellow">
            <span className="font-body text-[0.7em]">{n.page}/</span>
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

// Phones: slim sticky bar, the purple contents page opens full screen
function MobileBar() {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()
  return (
    <header className="[view-transition-name:bar] sticky top-0 z-40 flex h-14 items-center justify-between border-b-4 border-[#d9d9d9] bg-ink px-3 md:hidden">
      <Link to="/" aria-label="FlareZine, retour à la couverture">
        <img src="/zine/wordmark.webp" alt="FlareZine" width={1400} height={563} className="h-11 w-auto" />
      </Link>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="tape min-h-11 px-4 font-display text-xl uppercase italic">
        Sommaire
      </button>
      <dialog ref={dialog} aria-label="Sommaire" className="m-0 h-dvh max-h-none w-full max-w-none bg-purple p-5 text-cream backdrop:bg-ink">
        <div className="flex min-h-full flex-col gap-8">
          <div className="flex items-start justify-between">
            <p className="tape -rotate-3 px-5 py-1 font-display text-5xl uppercase italic">Sommaire</p>
            <button type="button" onClick={close} aria-label="Fermer le sommaire" className="grid size-11 place-items-center text-4xl leading-none">
              ×
            </button>
          </div>
          <Contents className="grid gap-3 border-2 border-yellow p-5 text-4xl" onNavigate={close} />
          <p className="mt-auto w-fit bg-yellow px-2 py-0.5 text-sm font-bold text-ink uppercase">Issue 001 January 27 2027</p>
        </div>
      </dialog>
    </header>
  )
}

function PageTurn() {
  const i = useLocation({ select: (l) => pageIndex(l.pathname) })
  const turn = [
    { p: PAGES[i - 1], arrow: '◂', name: 'Page précédente', side: '-rotate-1' },
    { p: PAGES[i + 1], arrow: '▸', name: 'Page suivante', side: 'col-start-2 rotate-1 justify-self-end text-right' },
  ]
  return (
    <nav aria-label="Tourner la page" className="mt-12 grid grid-cols-2 gap-4">
      {turn.map(
        ({ p, arrow, name, side }) =>
          p && (
            <Link key={name} {...p.link} aria-label={`${name} : ${p.label}`} className={`tape w-fit px-5 py-2 leading-none hover:bg-pink ${side}`}>
              <span className="text-sm font-bold">
                {arrow} p{p.page}
              </span>
              <span className="mt-1 block font-display text-2xl uppercase italic sm:text-4xl">{p.label}</span>
            </Link>
          ),
      )}
    </nav>
  )
}

function Layout() {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[17rem_1fr]">
      <MobileBar />
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto border-r-8 border-[#d9d9d9] bg-ink p-4 text-sm leading-snug md:flex">
        <p className="w-fit bg-yellow px-2 py-0.5 font-bold text-ink uppercase">Issue 001 January 27 2027</p>
        <Link to="/" aria-label="FlareZine, retour à la couverture">
          <img src="/logo.webp" alt="FlareZine" className="w-full" />
        </Link>
        <nav aria-label="Sommaire">
          <p className="font-bold uppercase">Sommaire</p>
          <Contents className="mt-2 grid gap-1 text-2xl" />
        </nav>
        <div className="mt-auto">
          <p className="font-bold uppercase">Flarezine editorial</p>
          <p>Editor : FLARE</p>
          <p>Art editor : FLARE</p>
          <p>Publish editor : FLARE</p>
          <p>Interviews : FLARE</p>
        </div>
      </aside>
      <div className="min-w-0 overflow-x-clip">
        <main className="[view-transition-name:page] px-3 pt-2 pb-8 sm:px-6">
          {/* One page width for the whole site */}
          <div className="mx-auto max-w-5xl">
            <Outlet />
            <PageTurn />
          </div>
        </main>
        {/* Colophon, from the contents page */}
        <section aria-label="Crédits" className="grid gap-6 bg-ink p-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {CREDITS.map((c) => (
            <div key={c.title}>
              <h2 className="font-display text-base uppercase">{c.title}</h2>
              {c.links.map(([label, href]) => (
                <a key={href} href={href} className="block w-fit break-all hover:text-yellow hover:underline">
                  {label}
                </a>
              ))}
            </div>
          ))}
          <p className="max-w-2xl sm:col-span-2 lg:col-span-3">
            <b className="block font-display text-base font-normal uppercase">Flarezine subscription</b>
            Malheureusement il n’est pas encore possible de souscrire à un abonnement à FLAREZINE. Ce numéro est unique et n’existe que pour fêter la
            sortie de notre premier EP - I Hope You’ll Find a Glimmer of Light in Everything I Couldn’t Give You. Peut-être on en fera d’autres ? En
            tout cas cimer de lire ça, on y a mis tout notre coeur ❤️‍🩹
          </p>
        </section>
        {/* 4e de couverture */}
        <footer className="grid min-h-80 place-items-center border-t-8 border-[#d9d9d9] bg-[radial-gradient(ellipse_at_center,#2a2a2a,#121212_70%)] p-10">
          <Link to="/" aria-label="Retour à la couverture" className="text-[#9a9a9a] transition-colors hover:text-cream">
            <Logo className="w-48 drop-shadow-[0_0_24px_#0008] sm:w-64" />
          </Link>
        </footer>
      </div>
    </div>
  )
}
