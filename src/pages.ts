import { linkOptions } from '@tanstack/react-router'
import { interviews } from './data'

// Page numbers from the printed contents page
export const NAV = [
  { link: linkOptions({ to: '/fonds-ecran' }), label: 'Wallpapers', page: '01' },
  { link: linkOptions({ to: '/sonneries' }), label: 'Ringtones', page: '01' },
  { link: linkOptions({ to: '/groupe' }), label: 'Meet the band', page: '03' },
  { link: linkOptions({ to: '/lyrics' }), label: 'Lyrics', page: '09' },
  { link: linkOptions({ to: '/interviews' }), label: 'Interviews', page: '11' },
  { link: linkOptions({ to: '/matos' }), label: 'Matos', page: '17' },
  { link: linkOptions({ to: '/presets' }), label: 'Presets', page: '18' },
  { link: linkOptions({ to: '/quiz' }), label: 'Quiz', page: '19' },
]

// Reading order for previous / next: the contents page, with each interview after the interviews index
const INTERVIEW_PAGE: Record<string, string> = { cuntroach: '11', harshivv: '15' }
export const PAGES = NAV.flatMap((n) => [
  { ...n, path: n.link.to as string },
  ...(n.link.to === '/interviews'
    ? interviews.map((it) => ({
        link: linkOptions({ to: '/interviews/$slug', params: { slug: it.slug } }),
        label: it.name,
        page: INTERVIEW_PAGE[it.slug],
        path: `/interviews/${it.slug}`,
      }))
    : []),
])

// -1 = the cover
export const pageIndex = (pathname: string) => PAGES.findIndex((p) => p.path === pathname.replace(/\/$/, ''))
