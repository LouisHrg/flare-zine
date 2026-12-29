import { createFileRoute } from '@tanstack/react-router'
import type { CSSProperties, ReactNode } from 'react'

export const Route = createFileRoute('/groupe')({ component: Groupe })

// "Meet the band" pages (native/03 to 07): each member gets the full page art, with the two cards laid over it.
// *At = card corner on the page: left %, top %, rotation in degrees
const BAND = [
  {
    name: 'Romy',
    age: 22,
    color: 'text-[#3d9ad6]',
    playlistColor: 'text-[#ea4aa6]',
    facts: ['Elle dort avec sa puff', 'A tenu un compte fan de Skrillex', 'Elle a que 19 ongles', 'Elle possède un aérographe à gravité et double action avec buse et compresseur'],
    playlist: [
      'L’0deur du v3nt! - TKKF',
      'Hopefully alone - Septemberistheonlytimeidontthinkaboutyou',
      'Drink - Destroy boys',
      'The uninvited - Chain cult',
      'mememe - 100gecs',
      'Pain - Pinkpantheress',
      'Carnage - Pressureside',
      'Cute without the E - Taking back Sunday',
      'Dragonkeep - Wings of Death',
    ],
    art: 'romy',
    factsAt: [43.1, 46.8, -8.4],
    playlistAt: [52.4, 71.6, 2.7],
  },
  {
    name: 'Louis',
    age: 31,
    color: 'text-[#3fd13a]',
    playlistColor: 'text-[#e8202e]',
    facts: ['Dans le hardcore juste pour l’argent', 'Tout le monde le déteste', 'Ne sors jamais sans son tire-tique', 'À fait le logo de la fédération de beach volley de l’équipe Guinéenne'],
    playlist: [
      'Sun Bleached Flies - Ethel Cain',
      '12 gauge autopsy - Peeling Flesh',
      'Plus Près De Toi - Amenra',
      'Agony - Yung Lean',
      'Punisher - Phoebe Bridgers',
      'Anything - Adrianne Lenker',
      'The Disconnect - Counterparts',
      'Anything But Me - Muna',
      '#20 - Aphex Twin',
      'Throw yourself to the sword - Die Spitz',
    ],
    art: 'louis',
    factsAt: [47.4, 16, 8],
    playlistAt: [56.7, 41.8, -2],
  },
  {
    name: 'Leo',
    age: 32,
    color: 'text-[#3d9ad6]',
    playlistColor: 'text-[#3fd13a]',
    facts: [
      'N’a jamais eu son code mais à quand même son permis',
      'Son tout premier concert c’était la Star Academy saison 1',
      'N’a pas de batterie',
      'À eu le Christ Cosmique au téléphone pour web designer Elvita',
    ],
    playlist: [
      'Solidarity - Enter Shikari',
      'Vampire Empire - Big Thief',
      'You’re to Blame - Nowhere 2 Run',
      'Drink Before the War - Sinéad O’Connor',
      'Mississippi Mud - Hank Williams III',
      'Make It Forever - George Clanton',
      'Tere Ishq Mein Nachenge - Neha Kakkar...',
      'Medicine - Bring Me The Horizon',
      'Goon Squad - Everybody Gets Hurt',
      'My Friends Over You - New Found Glory',
    ],
    art: 'leo',
    factsAt: [13.9, 77.5, 2.7],
    playlistAt: [54.1, 66.9, -2],
  },
  {
    name: 'Jeanne',
    age: 26,
    color: 'text-[#1f9a4a]',
    playlistColor: 'text-[#f07a1a]',
    facts: ['Bretonne phishing', 'Elle a pas peur du bonheur', 'A fait la route du rock \\m/', 'A un tatouage Fauve ≠'],
    playlist: [
      'Solidarity - Enter Shikari',
      'Vampire Empire - Big Thief',
      'You’re to Blame - Nowhere 2 Run',
      'Drink Before the War - Sinéad O’Connor',
      'Mississippi Mud - Hank Williams III',
      'Make It Forever - George Clanton',
      'Tere Ishq Mein Nachenge - Neha Kakkar...',
      'Medicine - Bring Me The Horizon',
      'Goon Squad - Everybody Gets Hurt',
      'My Friends Over You - New Found Glory',
    ],
    art: 'jeanne',
    factsAt: [56.2, 39.5, -4],
    playlistAt: [45.6, 58.1, 7.5],
  },
  {
    name: 'Swann',
    age: 22,
    color: 'text-[#e8202e]',
    playlistColor: 'text-[#0f6b3a]',
    facts: [
      'A vu le spectacle de Norman quand il était petit',
      'Préfère qu’on le rembourse en kebabs',
      'A regarder Les Affanchis 7 fois',
      'Est Platine II sur rocket League (odeur)',
    ],
    playlist: [
      'Smells like teen Spirit - Nirvana',
      'Talk Tonight - Oasis',
      'Vienna - Billy Joel',
      'Is it really you ? - Loathe',
      'Your graduation - Modern Baseball',
      'Waste away - saturday at your place',
      'How Do You Know It’s Not Armadillo Shells? - Hot Mulligan',
      'The Dress - Dijon',
    ],
    art: 'swann',
    factsAt: [56.2, 45.9, -4.5],
    playlistAt: [57.1, 62.1, 7.5],
  },
]

function Card({ title, color, at: [left, top, deg], indent = '', children }: { title: string; color: string; at: number[]; indent?: string; children: ReactNode }) {
  return (
    <div
      style={{ '--x': `${left}%`, '--y': `${top}%`, '--r': `${deg}deg` } as CSSProperties}
      className="relative bg-ink pb-4 text-sm leading-snug @3xl:absolute @3xl:top-(--y) @3xl:left-(--x) @3xl:w-[37.5%] @3xl:origin-top-left @3xl:rotate-(--r) @3xl:pb-[2cqw] @3xl:text-[1.55cqw]"
    >
      <h2 className={`bg-white px-3 pt-1 font-display text-3xl leading-none uppercase @3xl:px-[1cqw] @3xl:pt-[0.4cqw] @3xl:text-[3.6cqw] ${color} ${indent}`}>{title}</h2>
      <div className="px-3 pt-3 @3xl:px-[1cqw] @3xl:pt-[1.4cqw]">{children}</div>
    </div>
  )
}

// Page width set by the layout: 64rem at most, beside the 17rem sidebar
const SIZES = '(min-width: 1344px) 1024px, (min-width: 768px) calc(100vw - 20rem), 100vw'
const srcSet = (name: string) => `/zine/${name}.webp 1400w, /zine/${name}-2x.webp 2480w`

// No official links in the zine: each track opens a YouTube search
const listen = (track: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(track.replace(/\.+$/, ''))}`

const list = 'list-disc pl-[1.3em] [overflow-wrap:anywhere]'
const intro = 'p-3 text-lg leading-snug @3xl:absolute @3xl:p-0 @3xl:text-[2.3cqw]'

function Groupe() {
  return (
    <article className="mt-4 grid gap-8">
      <h1 className="sr-only">Meet the band</h1>
      <nav aria-label="Meet the band" className="sticky top-14 z-30 flex justify-between gap-1 md:top-2 md:justify-center md:gap-4">
        {BAND.map((m, i) => (
          <a key={m.name} href={`#${m.art}`} className={`bg-white px-2 pt-1 font-display text-xl leading-tight uppercase shadow-[3px_3px_0_#000] transition-transform hover:scale-110 sm:px-4 sm:text-3xl ${i % 2 ? 'rotate-2' : '-rotate-2'} ${m.color}`}>
            {m.name}
          </a>
        ))}
      </nav>
      {BAND.map((m) => (
        <section key={m.name} id={m.art} aria-label={m.name} className="@container scroll-mt-12 overflow-hidden bg-ink">
          <div className="relative">
            <img src={`/zine/band-${m.art}.webp`} srcSet={srcSet(`band-${m.art}`)} sizes={SIZES} alt={`${m.name} de FLARE, collage de photos`} width={1400} height={1980} loading={m.art === 'romy' ? 'eager' : 'lazy'} className="h-auto w-full" />
            {m.art === 'romy' && (
              <p className={`${intro} @3xl:top-[27%] @3xl:left-[3.6%] @3xl:w-[40%]`}>
                Tu préfères... faire partie de <b>FLARE</b> ou réussir ta vie ?? Eux, ils sont cinq et ils ont fait leur choix.
              </p>
            )}
            {m.art === 'louis' && (
              <p className={`${intro} @3xl:top-[2.3%] @3xl:left-[3%]`}>
                <b>FLARE</b>, Dégâts émotionnels et physiques.
                <br />
                Défouloir des cœurs brisés depuis 2k26.
              </p>
            )}
            <div className="grid gap-4 p-3 @lg:grid-cols-2 @3xl:contents">
              <Card title={m.name} color={m.color} at={m.factsAt} indent={m.art === 'jeanne' ? '@3xl:pl-[13.5cqw]' : ''}>
                <p className={m.art === 'jeanne' ? '@3xl:ml-[11cqw]' : ''}>{m.age} ans :</p>
                <ul className={`mt-[1em] ${list} ${m.art === 'jeanne' ? '@3xl:ml-[7cqw]' : ''}`}>
                  {m.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </Card>
              <Card title="Playlist" color={m.playlistColor} at={m.playlistAt}>
                <ul className={list}>
                  {m.playlist.map((t) => (
                    <li key={t}>
                      <a href={listen(t)} target="_blank" rel="noreferrer" className="hover:text-yellow hover:underline">
                        {t}
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            {/* Her hand and the bass neck pass in front of the card */}
            {m.art === 'jeanne' && <img src="/zine/band-jeanne-front.webp" srcSet={srcSet('band-jeanne-front')} sizes={SIZES} alt="" loading="lazy" className="pointer-events-none absolute inset-0 hidden w-full @3xl:block" />}
          </div>
        </section>
      ))}
    </article>
  )
}
