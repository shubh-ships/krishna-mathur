import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import works from './works.json'
import Home from './Home.jsx'
import Work from './Work.jsx'

// Each artwork lives at #its-slug, so every page has its own link and the
// site runs on any host with no server setup.
const read = () => decodeURIComponent(window.location.hash.slice(1))
const find = (id) => works.findIndex((w) => w.slug === id)

export const place = { homeY: 0 } // where the visitor was on the main page

export default function App() {
  const [id, setId] = useState(read)
  const index = find(id)

  useEffect(() => {
    const go = () => {
      const next = read()
      const wasHome = find(read.last ?? '') < 0
      const toHome = find(next) < 0
      if (wasHome && !toHome) place.homeY = window.scrollY
      read.last = next
      const show = () => {
        flushSync(() => setId(next))
        const section = toHome && next && document.getElementById(next)
        if (section) section.scrollIntoView()
        else window.scrollTo(0, toHome ? place.homeY : 0)
      }
      if (wasHome && toHome) return show()
      if (document.startViewTransition) document.startViewTransition(show).ready.catch(() => {})
      else show()
    }
    read.last = read()
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (find(read.last) < 0 && read.last) document.getElementById(read.last)?.scrollIntoView()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])

  useEffect(() => {
    document.title = index < 0 ? 'Krishna Mati Studio' : `${works[index].title} | Krishna Mati Studio`
  }, [index])

  return index < 0 ? <Home /> : <Work key={id} index={index} />
}
