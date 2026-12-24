import { useRef } from 'react'
import works from './works.json'
import Landscape from './Landscape.jsx'
import { Chowki, Footer, Header, Mark } from './parts.jsx'

const group = (g) => works.filter((w) => w.group === g)
// how the works hang together, row by row
const publicRows = [
  ['the-boatmen-of-kumaon', 'kumaon-regiment', 'mother-earth'],
  ['daffodils', 'jim-corbett-park', 'aipan'],
  ['nainital-landscape', 'architectural-heritage-of-kumaon'],
]
const paintingRows = [
  ['chholiya', 'chholiya-of-kumaon'],
  ['phool-dei-and-ghughuti', 'the-kumaoni-woman', 'pichora'],
  ['paltan-bazaar', 'holi', 'kumaon-woollens'],
  ['trekking-trails-of-nainital', 'khadi-holi-and-baithaki-holi', 'a-glimpse-of-nainital'],
  ['shri-golju-devta', 'kainchi-dham', 'kumaoni-topi'],
]
const heights = [94, 100, 90, 98, 92, 100, 95, 98] // a natural, uneven skyline

function Sculptures() {
  const row = useRef(null)
  const move = (d) => row.current.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section id="works" className="relative bg-linear-to-b from-[#1f4231] to-[#14261c] pt-16 text-chalk sm:pt-24">
      <div className="gutter"><Title>Sculptures</Title></div>
      <div className="absolute inset-x-0 bottom-0 h-[78px] bg-ink max-xl:h-[154px]" />
      <div ref={row} id="strip" className="no-bar flex snap-x snap-proximity overflow-x-auto px-3 [--h:clamp(290px,46vh,400px)] sm:px-6 xl:justify-between xl:[--h:clamp(280px,25vw,440px)]">
        {group('sculpture').map((w, i) => (
          <a key={w.slug} href={`#${w.slug}`} className="group flex w-[calc(var(--h)*.6)] flex-none snap-center flex-col items-center justify-end xl:w-auto xl:flex-1">
            <img src={`./img/${w.slug}-cut.webp`} alt={`${w.title}, sculpture`} style={{ height: `calc(var(--h) * ${heights[i] / 100})` }}
              className="w-auto max-w-none origin-bottom transition-transform duration-500 group-hover:scale-[1.05]" />
            <span className="relative -mt-2.5 flex min-h-20 w-full items-start justify-center bg-ink px-2 pt-5 pb-4 text-center font-medium leading-tight text-cream underline-offset-4 group-hover:underline sm:-mt-3">{w.title}</span>
          </a>
        ))}
      </div>
      <div className="relative flex justify-center gap-3 bg-ink pb-7 text-cream xl:hidden">
        {[[-1, 'Previous sculptures', 'M15 5L8 12L15 19'], [1, 'More sculptures', 'M9 5L16 12L9 19']].map(([d, label, p]) => (
          <button key={d} aria-label={label} onClick={() => move(d)} className="grid size-12 cursor-pointer place-items-center rounded-full border-2 border-cream/60">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={p} /></svg>
          </button>
        ))}
      </div>
    </section>
  )
}

const Card = ({ w }) => {
  const { src, w: a, h: b } = w.images[0]
  const r = a / b
  const wide = r > 1 || w.slug === 'phool-dei-and-ghughuti'
  return (
    <a href={`#${w.slug}`} className={`group block min-w-0 ${wide ? 'wide' : 'tall'}`} style={{ '--r': r.toFixed(3) }}>
      <span className="block overflow-hidden">
        <img src={`./img/${src}-s.jpg`} srcSet={`./img/${src}-s.jpg 760w, ./img/${src}.jpg 1400w`} sizes="(min-width:700px) 40vw, 92vw" width={a} height={b} alt={w.title} loading="lazy"
          className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </span>
      <b className="mt-3 block font-display text-xl leading-tight font-normal underline-offset-4 group-hover:underline sm:text-[22px]">{w.title}</b>
      {(w.subtitle || w.artist.startsWith('Shalini')) && <span className="mt-0.5 block text-[15px] leading-snug opacity-80">{w.artist.startsWith('Shalini') ? `By ${w.artist}` : w.subtitle}</span>}
    </a>
  )
}

const Wall = ({ rows }) => (
  <div className="wall">
    {rows.map((r) => <div key={r[0]} className="row">{r.map((s) => <Card key={s} w={works.find((w) => w.slug === s)} />)}</div>)}
  </div>
)

const Title = ({ children }) => <h2 className="mb-8 text-[clamp(38px,7vw,84px)] sm:mb-12">{children}</h2>

export default function Home() {
  const mural = works.find((w) => w.slug === 'the-living-heritage-of-kumaon')
  return (
    <>
      <main>
        <section className="relative flex h-[min(92svh,900px)] min-h-[600px] sm:h-[max(92svh,calc(36.3vw+365px))] flex-col overflow-hidden bg-linear-to-b from-cream to-[#f0c488]">
          <Header home />
          <div className="absolute inset-x-0 bottom-0 h-[56%] min-h-[330px] sm:h-[60%]"><Landscape /></div>
          <div className="gutter relative z-10 pt-2 text-center">
            <h1 className="font-logo font-medium uppercase">
              <Mark className="mx-auto w-[clamp(118px,11vw,170px)]" />
              <span className="mt-4 block pl-[.16em] text-[clamp(30px,6vw,84px)] leading-none tracking-[.16em]">Krishna Mati</span>
              <span className="mt-2 block pl-[.5em] text-[clamp(16px,2.4vw,32px)] leading-tight tracking-[.5em] sm:mt-3">Studio</span>
            </h1>
            <p className="mx-auto mt-4 max-w-[30em] text-lg leading-snug font-medium text-balance sm:text-xl">Meaningful, site-specific and sustainable artworks in public spaces</p>
          </div>
        </section>

        <section id="studio" className="gutter grid items-center gap-x-[5vw] gap-y-10 py-16 sm:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div className="max-w-[680px]">
            <Title>About Krishna Mati Studio</Title>
            <p className="text-[21px] leading-snug sm:text-2xl">Krishna Mati Studio is a creative initiative dedicated to meaningful, site-specific and sustainable artworks in public spaces.</p>
            <p className="mt-6">Working with artists, sculptors, artisans and craftspeople, the studio brings traditional knowledge together with contemporary practice.</p>
            <p className="mt-4">It creates public sculptures, scrap-metal installations and murals, often using reclaimed materials to celebrate local histories, cultural identities and ecology.</p>
          </div>
          <a href="#jim-corbett-park" className="group block">
            <img src="./img/jim-corbett-park.jpg" width={works.find((w) => w.slug === 'jim-corbett-park').images[0].w} height={works.find((w) => w.slug === 'jim-corbett-park').images[0].h} alt="Jim Corbett Park, a scrap-metal installation" className="w-full" />
            <span className="mt-3 block underline-offset-4 group-hover:underline">Jim Corbett Park, made in scrap metal</span>
          </a>
        </section>
        <div className="aipan" />
        <Sculptures />
        <div className="aipan" />

        <section className="gutter py-16 sm:py-28">
          <Title>Public art and installations</Title>
          <Wall rows={publicRows} />
        </section>

        <section className="bg-night text-chalk">
          <a href={`#${mural.slug}`} className="group block">
            <img src={`./img/${mural.images[0].src}.jpg`} width={mural.images[0].w} height={mural.images[0].h} alt={mural.title} loading="lazy" className="w-full max-sm:h-[260px] max-sm:object-cover max-sm:object-[78%_50%]" />
            <span className="gutter block pt-5"><b className="font-display text-2xl font-normal underline-offset-4 group-hover:underline sm:text-3xl">{mural.title}</b></span>
          </a>
          <div className="gutter py-16 sm:py-28">
            <Title>Paintings</Title>
            <Wall rows={paintingRows} />
          </div>
        </section>

        <section id="artist" className="relative overflow-hidden bg-geru text-chalk">
          <div className="gutter relative grid items-center gap-x-[5vw] gap-y-6 pt-10 pb-20 sm:py-28 lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)]">
            <div className="relative -mx-[14vw] grid place-items-center sm:mx-auto sm:w-[560px] lg:order-2 lg:-mr-[4vw] lg:w-full">
              <Chowki className="turn w-full opacity-70" />
              <img src="./img/gayatri-mathur.jpg" width="384" height="384" alt="Dr. Gayatri Mathur" loading="lazy" className="absolute w-[48.5%] rounded-full" />
            </div>
            <div className="max-w-[640px]">
              <Title>About the artist</Title>
              <p className="text-[21px] leading-snug sm:text-2xl">Dr. Gayatri Mathur is an accomplished visual artist, curator and cultural administrator with over two decades of experience across academic institutions, international cultural platforms and the Ministry of Culture, Government of India.</p>
              <p className="mt-6">Born and brought up across Nainital, Almora and Haldwani, she comes from a Kumaoni family associated with Kumaon Woollens. Growing up connected to the region’s traditions of craftsmanship and material culture, she developed a deep engagement with its cultural heritage.</p>
              <p className="mt-4">Her practice explores the intersections of cultural memory, ecology, sustainability and contemporary public art, often translating regional narratives and traditional visual languages into sculptural expressions. Her curatorial practice focuses on indigenous, feminist and socially engaged art forms, with a strong emphasis on cultural diplomacy and sustainable art.</p>
              <p className="mt-4">She has curated and coordinated exhibitions in Poland, Austria, Mexico and Bangladesh, and serves on academic boards and juries across India. Her work bridges traditional practices and contemporary expression, fostering inclusive narratives in the visual arts.</p>
            </div>
          </div>
          <div className="relative bg-[#7a1214]">
            <div className="gutter grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
              <List title="At Lalit Kala Akademi" lead="Dr. Mathur currently serves as a Programme Officer at Lalit Kala Akademi, where she has led national and international art initiatives, including:" items={['G20 Waste to Wonder National Animal Park', 'Varanasi Public Sculpture Project', 'Project PARI', 'India’s participation in the FIL Guadalajara Book Fair']} />
              <List title="Education" items={['D.Litt. (currently pursuing), Rajkumari Indira Singh Kala Sangit Vishwavidyalaya, Khairagarh', 'Ph.D. in Drawing & Painting, Banasthali Vidyapith', 'MA, Central Saint Martins College of Art and Design, University of the Arts London', 'MBA in Human Resource, Manipal University Jaipur']} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

const List = ({ title, lead, items }) => (
  <div>
    <h3 className="text-3xl">{title}</h3>
    {lead && <p className="mt-4 max-w-[56ch]">{lead}</p>}
    <ul className="mt-4 space-y-2.5">{items.map((t) => <li key={t} className="leading-snug">{t}</li>)}</ul>
  </div>
)
