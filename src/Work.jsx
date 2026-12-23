import { useEffect, useRef } from 'react'
import works from './works.json'
import { Chowki, Footer, Header } from './parts.jsx'

export default function Work({ index }) {
  const w = works[index]
  const prev = works[(index + works.length - 1) % works.length]
  const next = works[(index + 1) % works.length]
  const zoom = useRef(null)
  const wide = !w.cutout && w.images[0].w / w.images[0].h > 1.25

  useEffect(() => {
    const key = (e) => {
      if (zoom.current?.open || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowLeft') window.location.hash = prev.slug
      if (e.key === 'ArrowRight') window.location.hash = next.slug
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [prev, next])

  const facts = [['Artist', w.artist], ['Type', w.type], ['Medium', w.medium], ['Size', w.size], ['Location', w.location]].filter(([, v]) => v)
  const open = (src) => {
    zoom.current.querySelector('img').src = src
    zoom.current.showModal()
  }

  return (
    <>
      <div className="relative overflow-hidden text-chalk" style={{ background: w.color }}>
        <Header />
        <main className={`gutter relative pt-4 pb-16 sm:pb-24 ${wide ? '' : 'grid items-center gap-x-[6vw] gap-y-10 lg:grid-cols-[1.1fr_1fr]'}`}>
          {w.cutout ? (
            <figure className="relative mx-auto grid w-full max-w-[640px] place-items-center py-6">
              <Chowki className="turn absolute w-[118%] max-w-none opacity-45 sm:w-full" />
              <img src={`./img/${w.slug}-cut.webp`} alt={w.title} className="relative h-[clamp(400px,74svh,740px)] w-auto max-w-[82%] object-contain" />
            </figure>
          ) : (
            <figure className={`grid gap-4 ${wide ? 'max-sm:-mx-[max(5vw,18px)]' : 'justify-items-center'}`}>
              {w.images.map((m, i) => (
                <button key={m.src} onClick={() => open(`./img/${m.src}.jpg`)} aria-label={`Look closer at ${w.title}`} className="mx-auto block cursor-zoom-in">
                  <img src={`./img/${m.src}.jpg`} width={m.w} height={m.h} alt={i ? `${w.title}, second group` : w.title} className="mx-auto h-auto w-auto max-w-full shadow-[0_24px_50px_-12px_rgb(0_0_0/.55)] sm:max-h-[84svh]" style={{ minWidth: `min(100%, ${wide ? 900 : 420}px)`, objectFit: 'contain' }} />
                </button>
              ))}
            </figure>
          )}
          <article className={wide ? 'mt-10 grid gap-x-[6vw] gap-y-8 sm:mt-14 lg:grid-cols-[1fr_1.15fr]' : ''}>
            <div>
              <h1 className="text-[clamp(42px,6.4vw,92px)] leading-[.98] [overflow-wrap:break-word]">{w.title}</h1>
              {w.subtitle && <p className="mt-4 text-xl leading-snug sm:text-2xl">{w.subtitle}</p>}
              <dl className="mt-7">
                {facts.map(([k, v]) => <div key={k} className="flex gap-4 border-t border-chalk/35 py-2.5"><dt className="w-20 flex-none opacity-80">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
              </dl>
            </div>
            <div className={`max-w-[62ch] ${wide ? 'lg:pt-2' : 'mt-7'}`}>
              {w.text.map((t, i) => <p key={i} className={i ? 'mt-4' : 'text-[19px] leading-normal sm:text-xl'}>{t}</p>)}
            </div>
          </article>
        </main>
      </div>
      <nav aria-label="More works" className="grid text-chalk sm:grid-cols-[1fr_2fr]">
        <Tile w={next} label="Next work" big />
        <Tile w={prev} label="Previous work" />
      </nav>
      <Footer />
      <dialog ref={zoom} onClick={() => zoom.current.close()} className="m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out overflow-auto bg-black/95 p-0">
        <div className="grid min-h-full w-max min-w-full place-items-center"><img alt={`${w.title}, enlarged`} className="max-w-none max-sm:h-[88dvh] sm:max-h-dvh sm:max-w-[100vw]" /></div>
        <button className="fixed top-[max(12px,env(safe-area-inset-top,0px))] right-3 min-h-11 cursor-pointer rounded-full bg-chalk px-5 font-semibold text-ink">Close</button>
      </dialog>
    </>
  )
}

const Tile = ({ w, label, big }) => (
  <a href={`#${w.slug}`} style={{ background: w.color }} className={`group relative flex items-center justify-between gap-5 overflow-hidden px-[max(5vw,18px)] ${big ? 'min-h-44 sm:order-2 sm:min-h-64' : 'min-h-28 sm:px-8'}`}>
    <span className="relative py-6">
      <span className="opacity-85">{label}</span>
      <b className={`mt-1 block font-display leading-tight font-normal underline-offset-4 group-hover:underline ${big ? 'text-3xl sm:text-5xl' : 'text-2xl'}`}>{w.title}</b>
    </span>
    {big && <img src={w.cutout ? `./img/${w.slug}-cut.webp` : `./img/${w.images[0].src}-s.jpg`} alt="" loading="lazy" className={`flex-none self-end transition-transform duration-500 group-hover:-translate-y-2 ${w.cutout ? '-mb-16 h-52 sm:-mb-24 sm:h-80' : 'my-6 h-32 max-w-[42%] object-cover sm:h-52'}`} />}
  </a>
)
