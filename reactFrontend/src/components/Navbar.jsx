import { Link } from 'react-router-dom'
import '../css/extruded.css'
import '../css/navbar.css'

/**
 * The 3D bar at the top of every page. The two fades sit over its left side
 * and underside, so the block disappears into the background.
 */
export function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-block extruded" aria-label="Main">
        <ul className="navbar-links">
          {/* Home and Collection have no pages yet */}
          <li className="navbar-item">
            <span className="navbar-soon" title="Coming soon">Home</span>
          </li>
          <li className="navbar-item">
            <span className="navbar-soon" title="Coming soon">Collection</span>
          </li>
          <li className="navbar-item navbar-item-current">
            <Link to="/">Your Stories</Link>
          </li>
        </ul>
        <span className="navbar-fade navbar-fade-bottom" aria-hidden="true" />
        <span className="navbar-fade navbar-fade-left" aria-hidden="true" />
      </nav>
    </header>
  )
}

export default Navbar
