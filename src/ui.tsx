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
  pink: 'leopard',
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

// Black band with the "how to" boxes
export function ServeBand() {
  return (
    <div className="mt-8 grid items-center gap-3 border-y-2 border-yellow bg-ink p-3 md:grid-cols-[1fr_1.4fr_1fr]">
      <ol className="-rotate-1 list-inside list-decimal bg-yellow px-6 py-3 text-sm leading-tight font-bold text-ink">
        <li>Choisis ton fond ou ta sonnerie</li>
        <li>Note le code</li>
        <li>Clique dessus, c’est tout !</li>
      </ol>
      <p className="border-2 border-cream px-6 py-3 text-center">
        <span className="block text-sm uppercase">Logos & sonneries</span>
        <span className="block font-display text-3xl text-yellow uppercase italic sm:text-4xl">Tape le code</span>
        <span className="block text-sm uppercase">Servez-vous !</span>
      </p>
      <p className="rotate-1 bg-blue px-6 py-3 text-center font-bold leading-tight text-ink">
        Disponible aussi
        <br />
        par minitel :
        <span className="block font-display">3617 FLAREZINE</span>
      </p>
    </div>
  )
}

export function WallpaperGrid({ items = wallpapers, cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' }: { items?: typeof wallpapers; cols?: string }) {
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {items.map((w, i) => (
        <li key={w.code} className="relative text-center">
          {i < 2 && (
            <span className="sticker absolute -top-3 -right-3 z-10 grid size-12 animate-wiggle place-items-center bg-yellow font-display text-[10px] text-ink">
              HOT!
            </span>
          )}
          <a href={w.src} download={`flare-${w.code}.webp`} className="block transition-transform hover:-rotate-2" aria-label={`Télécharger le fond d’écran ${w.title}`}>
            <img src={w.src} alt="" loading="lazy" className="aspect-[921/2000] w-full border-4 border-cream object-cover shadow-[5px_5px_0_#000]" />
          </a>
          <p className="mt-1 text-sm font-bold text-yellow">{w.code}</p>
          <p className="text-xs leading-tight">{w.title}</p>
        </li>
      ))}
    </ul>
  )
}

// Placeholder "photo": emoji on a gradient, framed like a print
export function Thumb({ emoji, bg, className = '' }: { emoji: string; bg: string; className?: string }) {
  return (
    <div aria-hidden className={`grid place-items-center border-4 border-cream shadow-[5px_5px_0_#000] ${className}`} style={{ background: bg }}>
      <span className="drop-shadow-[2px_2px_0_#0006]">{emoji}</span>
    </div>
  )
}

export const stars = (level: number) => '★'.repeat(level) + '☆'.repeat(3 - level)

export const backLink = 'tape mb-4 inline-block px-3 py-1 font-display text-xs uppercase italic'

// Four-point sparkle from the covers
export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} fill="currentColor">
      <path d="M50 0C53 36 64 47 100 50C64 53 53 64 50 100C47 64 36 53 0 50C36 47 47 36 50 0Z" />
    </svg>
  )
}

// Back-cover mark: sparkle + slanted F
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden className={className} fill="currentColor">
      <path d="M32 6C34 26 40 32 60 34C40 36 34 42 32 62C30 42 24 36 4 34C24 32 30 26 32 6Z" />
      <path d="M62 38H112L109 50H76L74 58H102L99 70H71L66 92H48Z" />
    </svg>
  )
}
