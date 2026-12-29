import type { ReactNode } from 'react'
import { wallpapers } from './data'

// Yellow tilted tape title, as "THIS WEEK" on the cover
export function Pill({ children, as: Tag = 'h2', className = '' }: { children: ReactNode; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag className={`tape w-fit -rotate-2 px-5 py-1 font-display text-2xl leading-tight uppercase italic sm:text-4xl ${className}`}>
      {children}
    </Tag>
  )
}

const TONES = {
  purple: 'bg-purple',
  black: 'bg-ink',
  sky: 'rounded-[2rem]! border-0! bg-sky text-ink',
}

// Yellow-ruled box with the tape title overlapping its top edge ("EVERY WEEK")
export function Panel({ title, tone = 'purple', as, children, className = '' }: { title: ReactNode; tone?: keyof typeof TONES; as?: 'h1' | 'h2'; children: ReactNode; className?: string }) {
  return (
    <section className={`mt-10 flex flex-col border-2 border-yellow px-3 pb-4 sm:px-4 ${TONES[tone]} ${className}`}>
      <Pill as={as} className="relative -top-6 -mb-3 -ml-2 text-xl! sm:text-2xl! xl:text-3xl!">
        {title}
      </Pill>
      {children}
    </section>
  )
}

// Phone-ad order band, from the "Ads" page
export function ServeBand() {
  return (
    <div className="mt-8 grid items-center gap-4 rounded-[2rem] bg-ink p-5 md:grid-cols-2">
      <p className="rounded-3xl bg-rose px-6 py-3 text-center text-ink">
        <span className="block text-sm">Appel le : <b>0907 787 9620</b></span>
        <span className="block text-sm">ou texte nous :</span>
        <span className="block font-display text-2xl uppercase sm:text-3xl">Flare + code to 88066</span>
      </p>
      <p className="text-xs leading-snug">
        *Coût : 0,00 € TTC/min, sans abonnement, sans minitel (désolé). FlareZine N°1 - Pour de faux, mais avec amour. N’essayez pas les numéros on
        sait jamais.
      </p>
    </div>
  )
}

export function WallpaperGrid({ items = wallpapers, cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' }: { items?: typeof wallpapers; cols?: string }) {
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {items.map((w) => (
        <li key={w.code} className="relative text-center">
          <a href={w.src} download={`flare-${w.code}.webp`} className="block transition-transform hover:-rotate-2" aria-label={`Télécharger le fond d’écran ${w.title}`}>
            <img src={w.src} alt="" loading="lazy" className="aspect-[921/2000] w-full border-4 border-cream object-cover shadow-[5px_5px_0_#000]" />
          </a>
        </li>
      ))}
    </ul>
  )
}



export const backLink = 'tape mb-4 inline-block px-3 py-1 font-display text-xs uppercase italic'

// Back-cover mark: sparkle + slanted F
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden className={className} fill="currentColor">
      <path d="M32 6C34 26 40 32 60 34C40 36 34 42 32 62C30 42 24 36 4 34C24 32 30 26 32 6Z" />
      <path d="M62 38H112L109 50H76L74 58H102L99 70H71L66 92H48Z" />
    </svg>
  )
}

// "FLARE 666 Bass Guitar" from the Ads page
export function BassAd() {
  return (
    <section aria-label="Publicité" className="mt-8 grid items-center overflow-hidden rounded-[2rem] bg-ink sm:grid-cols-[2fr_3fr]">
      <img src="/zine/bass.webp" alt="Basse électrique couverte de stickers" loading="lazy" className="w-full" />
      <div className="p-5">
        <h2 className="-rotate-2 font-display text-3xl uppercase sm:text-4xl">
          Flare <span className="text-sky">666 bass guitar</span>
        </h2>
        <p className="mt-3 text-sm leading-snug">
          Te rêves de posséder ta propre basse électrique ? C’est le moment ou jamais ! Cette basse exclusive est idéale pour les débutants comme pour
          les musiciens confirmés. Avec son son puissant et son design original, tu seras prêt à monter sur scène.
        </p>
        <p className="mt-2 font-bold">
          Appel le : <span className="text-yellow">0907 787 9620</span>
        </p>
      </div>
    </section>
  )
}
