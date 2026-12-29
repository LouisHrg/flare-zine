import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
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

// Page numbers from the printed contents page
const NAV = [
  { to: '/fonds-ecran', label: 'Wallpapers', page: '01' },
  { to: '/sonneries', label: 'Ringtones', page: '01' },
  { to: '/groupe', label: 'Meet the band', page: '03' },
  { to: '/lyrics', label: 'Lyrics', page: '09' },
  { to: '/interviews', label: 'Interviews', page: '11' },
  { to: '/matos', label: 'Matos', page: '17' },
  { to: '/presets', label: 'Presets', page: '18' },
  { to: '/quiz', label: 'Quiz', page: '19' },
] as const

const CREDITS = [
  { title: 'Flarezine editorial', links: [['Insta-flare.hc', 'https://instagram.com/flare.hc'], ['Website-flarehc.fr', 'https://flarehc.fr/'], ['flare.hc@proton.me', 'mailto:flare.hc@proton.me']] },
  { title: 'Cuntroach', links: [['Insta-cvnt.roach', 'https://instagram.com/cvnt.roach'], ['cuntroachprog@proton.me', 'mailto:cuntroachprog@proton.me']] },
  { title: 'Mala Fama', links: [['Insta-malafamapunx', 'https://instagram.com/malafamapunx']] },
  { title: 'Harshivv', links: [['Insta-harshivvvv', 'https://instagram.com/harshivvvv'], ['TikTok-@harshivvvv', 'https://tiktok.com/@harshivvvv'], ['Website-harshivv.myportfolio.com', 'https://harshivv.myportfolio.com']] },
  { title: 'Mathieu Lecomte', links: [['Insta-otizum', 'https://instagram.com/otizum'], ['Website-mathieulecomte.fr', 'https://mathieulecomte.fr']] },
  { title: 'Louis', links: [['Insta-glt_louis_', 'https://instagram.com/glt_louis_'], ['Website-gltlouis.myportfolio.com', 'https://gltlouis.myportfolio.com']] },
]

function Layout() {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[17rem_1fr]">
      <aside className="flex flex-col gap-6 border-b-8 border-[#d9d9d9] bg-ink p-4 text-sm leading-snug md:sticky md:top-0 md:h-dvh md:overflow-y-auto md:border-r-8 md:border-b-0">
        <p className="w-fit bg-yellow px-2 py-0.5 font-bold text-ink uppercase">Issue 001 January 27 2027</p>
        <Link to="/" aria-label="FlareZine, retour à la couverture">
          <img src="/logo.webp" alt="FlareZine" className="w-40 md:w-full" />
        </Link>
        <nav aria-label="Sommaire">
          <p className="font-bold uppercase">Sommaire</p>
          <ul className="mt-2 grid grid-cols-2 gap-1 md:grid-cols-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="group flex items-baseline gap-2 font-display text-lg uppercase hover:text-yellow md:text-2xl [&.active]:text-yellow">
                  <span className="font-body text-base font-normal">{n.page}/</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto hidden md:block">
          <p className="font-bold uppercase">Flarezine editorial</p>
          <p>Editor : FLARE</p>
          <p>Art editor : FLARE</p>
          <p>Publish editor : FLARE</p>
          <p>Interviews : FLARE</p>
        </div>
      </aside>
      <div className="min-w-0 overflow-x-clip">
        <main className="px-3 pt-2 pb-8 sm:px-6">
          {/* One page width for the whole site */}
          <div className="mx-auto max-w-5xl">
            <Outlet />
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
