import { Link, createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/matos')({ component: Matos })

// Layout after the "Matos 2 Flare" zine spread (native/17_Matos2Flare.psd): purple half for Swann, green half for Louis

const sticker = 'w-full drop-shadow-[4px_6px_0_#0006]'

function Gear({ src, alt, name, kind, className = '', imgClass = sticker }: { src: string; alt: string; name: string; kind: string; className?: string; imgClass?: string }) {
  return (
    <figure className={className}>
      <img src={src} alt={alt} loading="lazy" className={imgClass} />
      <figcaption className="mt-2 leading-tight">
        <span className="block uppercase">{name}</span>
        <i>{kind}</i>
      </figcaption>
    </figure>
  )
}

function Heading({ children, two }: { children: ReactNode; two: string }) {
  return (
    <h2 className="font-display text-4xl leading-none uppercase sm:text-5xl">
      Matos <span className={two}>2</span> {children}
    </h2>
  )
}

function Matos() {
  return (
    <article className="mt-4 overflow-hidden">
      {/* Purple half: intro, set-up, Swann */}
      <section className="bg-grape p-4 sm:p-8">
        <div className="flex flex-col-reverse gap-6 lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <p className="-rotate-2 text-lg font-bold leading-snug sm:text-xl">
            Entre tradition et modernité, les 2 gros gourmands que sont les guitaristes de <b>FLARE</b> ont décidés de prendre le meilleur que
            peuvent offrir le monde de l’analogue et du numérique. Au lieu de simplement mettre un preamp numérique et envoyer le tout en façade,
            ils jouent sur un rig <span className="font-display text-2xl uppercase">hybride !</span>
          </p>
          <h1 className="tape w-fit -rotate-6 px-6 py-2 font-display text-5xl leading-[0.85] uppercase italic sm:text-7xl lg:justify-self-end">
            Matos
            <br />
            <span className="text-moss">2</span>Flare
          </h1>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-[1.2fr_auto_1fr]">
          <div>
            <h2 className="font-display text-4xl text-moss uppercase sm:text-5xl">Set-up</h2>
            <p className="mt-2">
              Utilisant respectivement un <b>Quad Cortex Mini</b> et un <b>Sonulab Stompstation Pro</b>, leur signal passe ensuite par un{' '}
              <b>power amp Harley-Benton</b> puis sort finalement par les cabs à leur disposition. Le plus de ce set-up est qu’il leur permet de
              jouer sur des <b>cabs</b> si la salle en fournit, ou directement <b>en façade</b> si la salle où ils jouent n’en propose pas. Sinon
              pour le gros de leur son, ils ont décidé de rester sur des bases solides en utilisant des <b>5150 boostés</b> avec un{' '}
              <b>overdrive TS-808</b> et un <b>gate</b> en début de chaîne.
            </p>
            <Gear
              src="/matos/sonulab-stompstation.webp"
              alt="Le préamp Sonulab Stompstation Pro"
              name="Sonulab Stompstation Pro"
              kind="Préamp numérique"
              className="mt-6 grid max-w-md grid-cols-[3fr_2fr] items-center gap-4"
            />
          </div>

          <Gear
            src="/matos/spira-j400.webp"
            alt="La Spira J-400 MGR de Swann, brandie à bout de bras"
            name="Spira J-400 MGR"
            kind="Guitare"
            className="mx-auto w-40 rotate-6 sm:w-48 md:row-span-2 lg:row-span-1"
          />

          <div>
            <Heading two="text-moss">Swann</Heading>
            <p className="mt-2">
              Swann joue sur une <b>Spira J-400 MGR</b>, sans modifications, bien qu’il compte remplacer le micro chevalet par un <b>Dimarzio</b>{' '}
              d’ici peu. Tout droit venu des contrées éloignées de Slovénie, cette guitare remplie l’entièreté du cahier des charges voulu par
              notre Swann favori : humbuckers spécifiquement taillés pour un son typé métal, locking tuners pour garantir une stabilité
              d’accordage, et une solidité parfaite pour prendre des coups et être maltraitée en concert, le tout pour un prix particulièrement
              raisonnable (y a pas de petites économies). De plus, la forme surfcaster est la cerise sur le gâteau : quitte à jouer comme une
              merde, autant le faire en ayant un peu de charisme.
            </p>
            <Gear
              src="/matos/harley-benton-gpa100.webp"
              alt="Le poweramp Harley Benton GPA-100"
              name="Harley Benton GPA-100"
              kind="Poweramp"
              className="mt-6 w-40 rotate-3 sm:w-48"
            />
          </div>
        </div>
      </section>

      {/* Green half: Louis */}
      <section className="grid gap-8 bg-moss p-4 sm:p-8 lg:grid-cols-2">
        <div>
          <Gear
            src="/matos/hils-hn3.webp"
            alt="La Hils HN3 headless de Louis en live"
            name="Hils HN3 + EMG super 77"
            kind="Guitare et micros"
            className="-rotate-1"
          />
          <div className="mt-6">
            <Heading two="text-grape">Louis</Heading>
            <p className="mt-2">
              Habitué par les petits engins, Louis a décidé de rester dans sa zone de confort et de jouer sur une guitare headless : une{' '}
              <b>Hils HN3</b>. Issue d’une marque sud coréenne, elle allie à la fois la brutalité d’un père alcoolique des années 30 et la
              modernité d’un papa poule déconstruit du XXIeme siècle. Le set de micros EMG permet d’enchaîner les riffs faisant baisser ton QI
              mais la petitesse de la guitare permet de faciliter la vie de Louis dans le métro de Paname et dans le coffre du van en tournée. Son
              prix réduit est aussi un atout en plus. Comme quoi, c’est pas la taille qui pousse le singe dans les orties (ou un truc comme ça je
              crois).
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <figure>
            <img src="/matos/pedalboard-louis.webp" alt="Le pedalboard de Louis : Quad Cortex Mini, footswitch et sampler Minerva" loading="lazy" className={sticker} />
            <figcaption className="mt-2 flex justify-between gap-4 leading-tight">
              <span>
                <span className="block uppercase">Quad Cortex Mini</span>
                <i>Préamp numérique</i>
              </span>
              <span className="text-right">
                <span className="block uppercase">Oscillator Devices Minerva</span>
                <i>Sampler</i>
              </span>
            </figcaption>
          </figure>

          <div className="mt-auto">
            <h2 className="font-display text-4xl uppercase sm:text-5xl">Choppe tout ça</h2>
            <div className="mt-2 border-2 border-cream bg-grape p-4">
              <p>À la base on voulait vous faire payer nos presets sur un plan snap foireux mais notre plug nous a lâché du coup on vous les file gratos...</p>
              <Link to="/presets" className="tape mt-4 inline-block px-4 py-1 font-display uppercase italic hover:bg-pink">
                Choppe le preset
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  )
}
