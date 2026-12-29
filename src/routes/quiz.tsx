import { createFileRoute } from '@tanstack/react-router'
import { useState, type CSSProperties } from 'react'
import { quiz, type Pibble } from '../data'

export const Route = createFileRoute('/quiz')({ component: Quiz })

// Palette of native/19_Quiz.psd: cream paper, pink splatter, orange title, pastel boxes
const SAND = 'bg-[#ebcfa3]', VIOLET = 'bg-[#9b9dc7]', YELLOW = 'bg-[#f5e17c]', ORANGE = 'bg-[#e0a154]'
// Box corners on the printed page, in PSD pixels. The arrows image covers the BOARD area.
const BOARD = { x: 130, y: 850, w: 2260, h: 1620 }
const BOXES: [number, number, string][] = [
  [401, 913, SAND], [1039, 913, VIOLET], [1731, 913, YELLOW],
  [388, 1396, VIOLET], [1024, 1396, ORANGE], [1731, 1396, SAND],
  [388, 1878, ORANGE], [1024, 1878, YELLOW], [1731, 1878, VIOLET],
]
const pct = (n: number, of: number) => `${(n / of) * 100}%`
const CARD = { hampib: 'bg-[#e0767f] text-white', chillpib: 'bg-[#ebd983]', turtlepib: 'bg-[#e0767f] text-white', fibble: 'bg-[#ebd983]' }
const FRAME = { hampib: 'border-[#cf1f71]', chillpib: 'border-[#78bcd8]', turtlepib: 'border-[#cf1f71]', fibble: 'border-[#78bcd8]' }
const NAME = { hampib: '[-webkit-text-stroke:6px_#cf1f71]', chillpib: '[-webkit-text-stroke:6px_#78bcd8]', turtlepib: '[-webkit-text-stroke:6px_#cf1f71]', fibble: '[-webkit-text-stroke:6px_#78bcd8]' }
const outlined = '[-webkit-text-stroke:6px_#e2832a] [paint-order:stroke_fill]'
const bubble =
  'absolute z-10 grid size-14 place-items-center rounded-full border-2 text-xl font-bold italic text-ink transition enabled:hover:scale-110 @2xl:size-[5.2cqw] @2xl:text-[2.6cqw]'

function Quiz() {
  const [path, setPath] = useState<number[]>([0])
  const [result, setResult] = useState<Pibble | null>(null)
  const current = result ? -1 : path[path.length - 1]

  const answer = (next: number | Pibble) => {
    if (typeof next === 'number') return setPath([...path, next])
    setResult(next)
    requestAnimationFrame(() => document.getElementById(`pibble-${next}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }
  const restart = () => {
    setPath([0])
    setResult(null)
  }

  return (
    <article className="mt-4 bg-[#f9faf5] bg-[url(/zine/quiz-splatter.webp)] bg-[length:max(100%,50rem)_auto] bg-no-repeat p-4 text-ink sm:p-8">
      <header className="grid items-center gap-4 md:grid-cols-[1fr_2.4fr]">
        <div className="mx-auto max-w-60 text-center">
          <div className="relative">
            <img src="/zine/quiz-orbit.webp" alt="" className="w-full" />
            <p className={`absolute top-[8%] left-[10%] -rotate-30 font-display text-4xl text-[#6fbad6] uppercase ${outlined}`}>Quiz</p>
          </div>
          <p className="mt-2 text-lg leading-tight font-bold italic">{quiz.intro}</p>
        </div>
        <h1 className="relative text-center font-display text-5xl leading-none text-white uppercase italic sm:text-7xl xl:text-8xl">
          <span aria-hidden className={`absolute inset-x-0 top-[0.5em] opacity-20 ${outlined}`}>{quiz.title}</span>
          <span aria-hidden className={`absolute inset-x-0 top-[0.25em] opacity-40 ${outlined}`}>{quiz.title}</span>
          <span className={`relative ${outlined}`}>{quiz.title}</span>
        </h1>
      </header>

      {/* Wide: the printed circuit. Narrow: one question at a time. */}
      <div className="@container mt-10">
        <div className="relative @2xl:aspect-[2260/1620]">
          <ol aria-live="polite">
            {quiz.questions.map((s, i) => {
              const active = i === current
              const [x, y, color] = BOXES[i]
              return (
                <li
                  key={s.q}
                  aria-current={active ? 'step' : undefined}
                  style={{ '--x': pct(x - BOARD.x, BOARD.w), '--y': pct(y - BOARD.y, BOARD.h), '--w': pct(517, BOARD.w), '--h': pct(315, BOARD.h) } as CSSProperties}
                  className={`relative m-6 min-h-40 place-items-center px-8 py-10 text-center text-lg leading-tight font-bold @2xl:absolute @2xl:top-(--y) @2xl:left-(--x) @2xl:m-0 @2xl:grid @2xl:h-(--h) @2xl:min-h-0 @2xl:w-(--w) @2xl:px-[2cqw] @2xl:py-0 @2xl:text-[2cqw] ${color} ${
                    active ? 'grid outline-4 outline-[#cf1f71]' : 'hidden'
                  }`}
                >
                  {i === 0 && (
                    <span className="absolute -top-5 -left-5 grid size-14 place-items-center rounded-full bg-[#e2832a] text-2xl font-bold text-white outline-2 outline-offset-4 outline-[#e2832a] @2xl:-left-[4cqw] @2xl:size-[7cqw] @2xl:text-[3.6cqw]">
                      Go
                    </span>
                  )}
                  <p>{s.q}</p>
                  <button type="button" disabled={!active} onClick={() => answer(s.no)} className={`${bubble} -top-6 -right-6 border-[#78bcd8] bg-[#f5e17c] @2xl:-top-[2.2cqw] @2xl:-right-[2.4cqw]`}>
                    no
                  </button>
                  <button type="button" disabled={!active} onClick={() => answer(s.yes)} className={`${bubble} -bottom-6 -left-6 border-[#cf1f71] bg-[#dfb9ca] @2xl:-bottom-[2.2cqw] @2xl:-left-[2.6cqw]`}>
                    yes
                  </button>
                </li>
              )
            })}
          </ol>
          <img src="/zine/quiz-arrows.webp" alt="" className="pointer-events-none absolute inset-0 hidden size-full @2xl:block" />
        </div>

      {result && (
        <p className="my-8 text-center">
          <button type="button" onClick={restart} className="rotate-1 border-2 border-ink bg-[#6fbad6] px-4 py-2 font-display uppercase italic hover:bg-[#e8b4c9]">
            Recommencer le circuit
          </button>
        </p>
      )}

      <ul className="mt-8 grid grid-cols-2 gap-3 @2xl:mt-0 @2xl:grid-cols-4">
        {(Object.keys(quiz.results) as Pibble[]).map((k) => {
          const r = quiz.results[k]
          return (
            <li
              key={k}
              id={`pibble-${k}`}
              className={`flex flex-col transition ${result && result !== k ? 'opacity-35' : ''} ${result === k ? '-rotate-1 scale-105' : ''}`}
            >
              <img src={r.img} alt={r.name} loading="lazy" className={`aspect-[543/621] w-full border-4 object-cover ${FRAME[k]}`} />
              <h2 className={`-mt-6 text-center font-display text-3xl text-white uppercase [paint-order:stroke_fill] ${NAME[k]}`}>{r.name}</h2>
              <p className={`flex-1 p-3 text-sm font-bold ${CARD[k]}`}>{r.text}</p>
            </li>
          )
        })}
      </ul>
      </div>
    </article>
  )
}
