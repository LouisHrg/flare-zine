import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import css from '../styles.css?url'
import { Logo } from '../ui'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'FlareZine — fonds d’écran, sonneries & quiz' },
    ],
    links: [
      { rel: 'stylesheet', href: css },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Bowlby+One&family=Metal+Mania&family=Space+Mono:wght@400;700&display=swap',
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

const NAV = [
  { to: '/fonds-ecran', label: 'Fonds d’écran', page: '02' },
  { to: '/sonneries', label: 'Sonneries', page: '03' },
  { to: '/interviews', label: 'Interviews', page: '04' },
  { to: '/lyrics', label: 'Lyrics', page: '05' },
  { to: '/tutos', label: 'Tutos', page: '06' },
  { to: '/quiz', label: 'Quiz', page: '07' },
  { to: '/presets', label: 'Presets', page: '08' },
] as const

const TICKER = 'Nouveau !!! ✦ Quel Pibble es-tu ? ✦ Les sonneries les + délires ✦ Fonds d’écran 2 ouf ✦ Special issue ✦ '.repeat(2)

function Layout() {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[17rem_1fr]">
      <aside className="flex flex-col gap-6 border-b-8 border-[#d9d9d9] bg-ink p-4 text-xs leading-snug md:sticky md:top-0 md:h-dvh md:overflow-y-auto md:border-r-8 md:border-b-0">
        <p className="w-fit bg-yellow px-2 py-0.5 font-bold text-ink uppercase">Issue 001 — Janvier 2027</p>
        <Link to="/" className="chrome font-chrome text-6xl leading-none">
          FlareZine
        </Link>
        <nav aria-label="Sommaire">
          <p className="font-bold uppercase">Sommaire</p>
          <ul className="mt-2 grid grid-cols-2 gap-1 md:grid-cols-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="group flex items-baseline gap-2 font-headline text-base uppercase hover:text-yellow md:text-xl [&.active]:text-yellow">
                  <span className="font-body text-base font-normal">{n.page}/</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:block">
          <p className="font-bold uppercase">Flarezine editorial</p>
          <p>Editor : FLARE</p>
          <p>Art editor : FLARE</p>
          <p>Interviews : FLARE</p>
        </div>
        <p className="mt-auto hidden text-[10px] text-cream/60 md:block">
          © FLAREZINE. Fonds d’écran et sonneries compatibles avec tous les navigateurs modernes. Mélodies du domaine public. Coût : 0,00 € TTC/min,
          sans abonnement. Pour de faux, mais avec amour.
        </p>
      </aside>
      <div className="min-w-0 overflow-x-clip">
        <div className="tape -mx-2 mt-4 -rotate-1 overflow-hidden py-1 font-display uppercase italic" aria-hidden>
          <div className="flex w-max animate-marquee">
            {[0, 1].map((k) => (
              <span key={k} className="px-4 whitespace-nowrap">{TICKER}</span>
            ))}
          </div>
        </div>
        <main className="px-3 pt-2 pb-8 sm:px-6">
          <Outlet />
        </main>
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
