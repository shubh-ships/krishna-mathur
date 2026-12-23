import { place } from './App.jsx'

export const Mark = ({ className = 'w-[74px]' }) => (
  <svg className={className} viewBox="515 60 820 390" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="26" d="M580 130V410L810 130L1040 410V130L1270 410M588 276L810 410" />
      <path strokeWidth="12" d="M530 410Q910 470 1320 410" />
    </g>
    <circle cx="1140" cy="96" r="30" fill="#c98a35" />
  </svg>
)

export const Header = () => (
  <header className="gutter relative z-20 flex items-center justify-between gap-4 pt-[max(14px,env(safe-area-inset-top,0px))] pb-3">
    <a href="#home" onClick={() => (place.homeY = 0)} className="flex min-h-11 items-center gap-3.5" aria-label="Krishna Mati Studio, home">
      <Mark />
      <span className="font-display text-xl max-sm:hidden">Krishna Mati Studio</span>
    </a>
    <nav className="flex gap-4 sm:gap-8">
      {['Works', 'About', 'Contact'].map((n) => (
        <a key={n} href={`#${n.toLowerCase()}`} className="flex min-h-11 items-center font-medium underline-offset-8 hover:underline">{n}</a>
      ))}
    </nav>
  </header>
)

// An Aipan floor drawing (chowki), built ring by ring.
const ring = (n, f) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}>{f(i)}</g>)
export const Chowki = ({ className = '' }) => (
  <svg viewBox="-300 -300 600 600" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle r="294" /><circle r="284" /><circle r="236" /><circle r="228" /><circle r="150" /><circle r="142" /><circle r="58" />
    {ring(36, () => <path d="M-20 -240L0 -278L20 -240M0 -256V-246" />)}
    {ring(16, () => <><path d="M0 -156C-34 -180 -26 -208 0 -222C26 -208 34 -180 0 -156M0 -166V-206" /><circle cx="44" cy="-206" r="3.5" fill="currentColor" transform="rotate(-1)" /></>)}
    <rect x="-98" y="-98" width="196" height="196" /><rect x="-98" y="-98" width="196" height="196" transform="rotate(45)" />
    {ring(8, () => <><path d="M0 -62C-20 -76 -14 -92 0 -100C14 -92 20 -76 0 -62" /><circle cy="-124" r="3.5" fill="currentColor" /></>)}
    {ring(12, () => <path d="M0 -14Q-9 -34 0 -50Q9 -34 0 -14" />)}
    <circle r="7" fill="currentColor" />
  </svg>
)

export const Footer = () => (
  <footer id="contact" className="bg-ink text-cream">
    <div className="aipan" />
    <div className="gutter flex flex-wrap justify-between gap-x-12 gap-y-8 py-14 pb-[max(56px,env(safe-area-inset-bottom,0px))] sm:py-20">
      <div>
        <h2 className="text-4xl sm:text-5xl">Contact the studio</h2>
        <p className="mt-3 max-w-md text-cream/85">For commissions, exhibitions and questions about a work.</p>
      </div>
      <div className="font-display text-[clamp(19px,5.4vw,30px)]">
        <a className="flex min-h-12 items-center underline decoration-1 underline-offset-8" href="mailto:krishnamatistudio@gmail.com">krishnamatistudio@gmail.com</a>
        <a className="flex min-h-12 items-center underline decoration-1 underline-offset-8" href="tel:+919821426929">+91 98214 26929</a>
      </div>
    </div>
  </footer>
)
