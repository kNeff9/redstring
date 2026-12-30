import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../css/extruded.css'
import '../css/navbar.css'

const PAGES = [
  { path: '/', label: 'Home' },
  { path: '/collection', label: 'Collection' },
  // A single timeline belongs to Your Stories too
  { path: '/stories', label: 'Your Stories', childPath: '/timelines/' },
]

function isCurrentPage({ path, childPath }, pathname) {
  return pathname === path || Boolean(childPath && pathname.startsWith(childPath))
}

/**
 * Puts the marker under the current item, sliding there if asked to. Does
 * nothing if it is already there or on its way, so a slide is never cut short.
 */
function placeMarker(marker, list, slide) {
  const current = list.querySelector('[aria-current="page"]')
  marker.hidden = !current
  if (!current) return

  const left = `${current.offsetLeft + current.offsetWidth / 2}px`
  if (marker.style.left === left) return

  marker.classList.toggle('navbar-marker-sliding', slide)
  marker.style.left = left
}

/**
 * The 3D bar at the top of every page. The two fades sit over its left side
 * and underside, so the block disappears into the background.
 */
export function Navbar() {
  const { pathname } = useLocation()
  const listRef = useRef(null)
  const markerRef = useRef(null)
  const isPlaced = useRef(false)

  // The first placement is instant, and every page change after it slides
  useLayoutEffect(() => {
    placeMarker(markerRef.current, listRef.current, isPlaced.current)
    isPlaced.current = true
  }, [pathname])

  // Items change width when the font loads or the window is resized
  useEffect(() => {
    const list = listRef.current
    const observer = new ResizeObserver(() => placeMarker(markerRef.current, list, false))
    for (const item of list.children) observer.observe(item)

    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar">
      <nav className="navbar-block extruded" aria-label="Main">
        <ul className="navbar-links" ref={listRef}>
          {PAGES.map((page) => (
            <li key={page.path}>
              <Link to={page.path} aria-current={isCurrentPage(page, pathname) ? 'page' : undefined}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="navbar-marker" ref={markerRef} aria-hidden="true" />
        <span className="navbar-fade navbar-fade-bottom" aria-hidden="true" />
        <span className="navbar-fade navbar-fade-left" aria-hidden="true" />
      </nav>
    </header>
  )
}

export default Navbar
