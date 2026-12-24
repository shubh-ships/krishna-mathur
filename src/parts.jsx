import { place } from './App.jsx'
import { email, phone, social } from './studio.js'

export const Mark = ({ className = 'w-[74px]' }) => (
  <svg className={className} viewBox="515 60 820 390" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="26" d="M580 130V410L810 130L1040 410V130L1270 410M588 276L810 410" />
      <path strokeWidth="12" d="M530 410Q910 470 1320 410" />
    </g>
    <circle cx="1140" cy="96" r="30" fill="#c98a35" />
  </svg>
)

const links = [['Studio', 'studio'], ['Works', 'works'], ['Artist', 'artist'], ['Contact', 'contact']]
export const Header = ({ home }) => (
  <header className={`gutter relative z-20 flex items-center gap-3 pt-[max(14px,env(safe-area-inset-top,0px))] pb-3 ${home ? 'justify-center sm:justify-end' : 'justify-between'}`}>
    {!home && (
      <a href="#home" onClick={() => (place.homeY = 0)} className="flex min-h-11 items-center gap-3.5" aria-label="Krishna Mati Studio, home">
        <Mark className="w-[58px] sm:w-[74px]" />
        <span className="font-logo text-[17px] tracking-[.12em] uppercase max-md:hidden">Krishna Mati Studio</span>
      </a>
    )}
    <nav className={`flex ${home ? 'gap-6 sm:gap-8' : 'gap-3.5 sm:gap-8'}`}>
      {links.map(([n, id]) => (
        <a key={id} href={`#${id}`} className="flex min-h-11 items-center font-medium underline-offset-8 hover:underline max-sm:text-base">{n}</a>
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

const Big = ({ href, children, ...p }) => (
  <a href={href} {...p} className="flex min-h-12 w-fit items-center underline decoration-1 underline-offset-8 hover:decoration-2">{children}</a>
)
export const Footer = () => {
  return (
    <footer id="contact" className="bg-ink text-cream">
      <div className="aipan" />
      <div className="gutter grid gap-x-[6vw] gap-y-14 py-16 sm:py-24 md:grid-cols-[1.25fr_1fr]">
        <div>
          <h2 className="text-[clamp(38px,7vw,84px)]">Contact us</h2>
          <p className="mt-4 max-w-md text-lg">Write to Krishna Mati Studio about commissions, exhibitions or any work on this site.</p>
          <div className="mt-6 font-display text-[clamp(19px,5.4vw,30px)]">
            <Big href={`mailto:${email}`}>{email}</Big>
            <Big href={`tel:${phone.dial}`}>{phone.show}</Big>
          </div>
        </div>
        <div>
          <h2 className="text-[clamp(38px,7vw,84px)]">Follow us</h2>
          <ul className="mt-5 flex flex-wrap gap-x-9 gap-y-2 font-display text-[clamp(19px,5.4vw,26px)]">
            {social.map(({ name, url, Icon }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noreferrer" className="group flex min-h-14 w-fit items-center gap-3.5">
                  <span className="grid size-12 flex-none place-items-center rounded-full bg-cream text-ink transition-colors group-hover:bg-geru group-hover:text-cream"><Icon className="size-6" aria-hidden="true" /></span>
                  <span className="underline-offset-8 group-hover:underline">{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="gutter flex items-center gap-4 border-t border-cream/25 pt-6 pb-[max(28px,env(safe-area-inset-bottom,0px))]">
        <Mark className="w-14" /><span className="font-logo text-[15px] tracking-[.12em] uppercase">Krishna Mati Studio</span>
      </div>
    </footer>
  )
}
